# Kubernetes manifests

Before deploying, replace:

```text
YOUR_DOCKERHUB_USERNAME/freshcart:1.0.0
```

with your actual image.

Deploy:

```bash
kubectl apply -f deployment.yaml
kubectl apply -f service.yaml

kubectl get pods
kubectl get svc
kubectl rollout status deployment/freshcart
```

Rolling update example:

```bash
kubectl set image deployment/freshcart \
  freshcart=YOUR_DOCKERHUB_USERNAME/freshcart:1.0.1

kubectl rollout status deployment/freshcart
```

Rollback:

```bash
kubectl rollout undo deployment/freshcart
```
