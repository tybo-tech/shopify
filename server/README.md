# 🚀 Start all containers
podman start shopify-api-container shopify-api-mysql-container shopify-api-phpmyadmin-container

# 🛑 Stop all containers
podman stop shopify-api-mysql-container shopify-api-phpmyadmin-container shopify-api-container

# 📋 Check running containers
podman ps

# 📋 Check all containers (running + exited)
podman ps -a

# 🧹 Optional: Remove containers
podman rm shopify-api-container shopify-api-mysql-container shopify-api-phpmyadmin-container

# 🧼 Optional: Prune all stopped containers
podman container prune

# 📦 If using podman-compose (with podman-compose.yml)
podman-compose up        # Start all
podman-compose down      # Stop and remove all
