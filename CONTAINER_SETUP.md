# Container setup

This is a static React/Vite site. Docker builds the site into static files and serves them with Nginx; Node.js is only needed during the image build.

## Run locally

From the project directory, build and start the container:

```sh
docker compose up --build -d
```

Open <http://localhost:8080>. To stop the container:

```sh
docker compose down
```

## ECS deployment flow

1. Build the image from this directory.
2. Push the image to a private Amazon ECR repository.
3. Create an ECS Fargate task definition using the ECR image and container port `80`.
4. Run an ECS service in public subnets with an Application Load Balancer for public HTTP/HTTPS access.

The existing manually managed EC2/Nginx deployment is separate from ECS. ECS deployment requires AWS permissions and creates AWS resources that may incur charges.
