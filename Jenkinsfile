pipeline {
    agent any

    environment {
        IMAGE = "zachadgar/freshcart"
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Validate') {
            steps {
                sh 'test -f index.html'
                sh 'test -f Dockerfile'
                sh 'test -f k8s/deployment.yaml'
                sh 'test -f k8s/service.yaml'
            }
        }

        stage('Docker Build and Push') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'dockerhub-creds',
                        usernameVariable: 'DOCKERHUB_USER',
                        passwordVariable: 'DOCKERHUB_TOKEN'
                    )
                ]) {
                    sh '''
                        set +x
                        set -e
                        trap 'docker logout >/dev/null 2>&1 || true' EXIT

                        echo "$DOCKERHUB_TOKEN" | docker login \
                            -u "$DOCKERHUB_USER" --password-stdin

                        docker build -t "$IMAGE:$BUILD_NUMBER" .
                        docker push "$IMAGE:$BUILD_NUMBER"
                    '''
                }
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                withCredentials([
                    file(
                        credentialsId: 'k3s-kubeconfig',
                        variable: 'KUBECONFIG_FILE'
                    )
                ]) {
                    sh '''
                        set -e

                        sed "s#YOUR_DOCKERHUB_USERNAME/freshcart:1.0.0#$IMAGE:$BUILD_NUMBER#" \
                            k8s/deployment.yaml > deployment-rendered.yaml

                        kubectl --kubeconfig="$KUBECONFIG_FILE" \
                            apply -f deployment-rendered.yaml

                        kubectl --kubeconfig="$KUBECONFIG_FILE" \
                            apply -f k8s/service.yaml

                        kubectl --kubeconfig="$KUBECONFIG_FILE" \
                            rollout status deployment/freshcart --timeout=180s

                        kubectl --kubeconfig="$KUBECONFIG_FILE" \
                            get pods -l app=freshcart -o wide

                        kubectl --kubeconfig="$KUBECONFIG_FILE" \
                            get service freshcart
                    '''
                }
            }
        }
    }
}
