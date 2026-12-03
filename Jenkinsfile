pipeline {
    agent any

    environment {
        IMAGE = "YOUR_DOCKERHUB_USERNAME/freshcart"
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
            }
        }

        stage('Docker Build') {
            steps {
                sh 'docker build -t $IMAGE:${BUILD_NUMBER} .'
            }
        }

        stage('Docker Push') {
            steps {
                // Configure Docker registry credentials in Jenkins.
                // Then push the versioned image.
                sh 'docker push $IMAGE:${BUILD_NUMBER}'
            }
        }

        stage('Deploy') {
            steps {
                // Configure kubectl credentials/context on the Jenkins agent.
                sh 'sed "s#YOUR_DOCKERHUB_USERNAME/freshcart:1.0.0#$IMAGE:${BUILD_NUMBER}#" k8s/deployment.yaml > /tmp/deployment.yaml'
                sh 'kubectl apply -f /tmp/deployment.yaml'
                sh 'kubectl apply -f k8s/service.yaml'
            }
        }

        stage('Smoke Test') {
            steps {
                echo 'Add your public/load-balancer URL health check here.'
            }
        }
    }
}
