# Starlight Starter Kit: Basics

[![Built with Starlight](https://astro.badg.es/v2/built-with-starlight/tiny.svg)](https://starlight.astro.build)

```
npm create astro@latest -- --template starlight
```

[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/withastro/starlight/tree/main/examples/basics)
[![Open with CodeSandbox](https://assets.codesandbox.io/github/button-edit-lime.svg)](https://codesandbox.io/p/sandbox/github/withastro/starlight/tree/main/examples/basics)
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/withastro/starlight&create_from_path=examples/basics)
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fwithastro%2Fstarlight%2Ftree%2Fmain%2Fexamples%2Fbasics&project-name=my-starlight-docs&repository-name=my-starlight-docs)

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro + Starlight project, you'll see the following folders and files:

```
.
├── public/
├── src/
│   ├── assets/
│   ├── content/
│   │   ├── docs/
│   └── content.config.ts
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

Starlight looks for `.md` or `.mdx` files in the `src/content/docs/` directory. Each file is exposed as a route based on its file name.

Images can be added to `src/assets/` and embedded in Markdown with a relative link.

Static assets, like favicons, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## Docker deployment

With Docker running, build and start the production container from the project
root. The image uses Node.js 24 and installs dependencies from
`package-lock.json` with `npm ci`.

```sh
docker build -t paellaplayer-site .
docker run --rm -p 4321:4321 paellaplayer-site
```

Open [http://localhost:4321](http://localhost:4321). The container runs Astro's
standalone Node server, which serves the prerendered documentation and renders
the dynamic player routes on demand.

To check both types of routes, open the
[Vanilla Player tutorial](http://localhost:4321/tutorial/vanilla/) and the
[Dual Stream example](http://localhost:4321/player/dual-stream-f-t-c).

Press Ctrl+C to stop the container. To leave it running in the background,
use the following command in place of the foreground `docker run` command.

```sh
docker run -d --name paellaplayer-site -p 4321:4321 paellaplayer-site
```

Use `docker logs paellaplayer-site` to view its logs and
`docker stop paellaplayer-site` to stop it. If port 4321 is already in use on
the host, change the mapping to `-p 8080:4321` and open
[http://localhost:8080](http://localhost:8080).

## Kubernetes deployment

### 1. Make the image available to the cluster

For a local cluster, build the image with `docker build -t paellaplayer-site .`
and load it into the cluster's container runtime if it uses a separate image
store. The default Deployment uses `paellaplayer-site:latest` and reuses it
when it is already present on the node.

For a registry-based deployment, replace the example registry and tag with
your own. Authenticate to the registry before pushing if required.

```sh
IMAGE=registry.example.com/your-project/paellaplayer-site:1.0.0
docker build -t "$IMAGE" .
docker push "$IMAGE"
```

In [the Deployment manifest](k8s/deployment.yaml), set the container's
`image` field to the full image name and tag. For a private registry, ensure
the cluster has pull credentials, for example through a Secret referenced in
the Pod spec's `imagePullSecrets`. Use a new tag for each release.

### 2. Apply the manifests

Run the commands from the project root. Check that the current context points
to your target cluster and namespace before applying the manifests. To use
another namespace, add `-n <namespace>` to the deployment and access commands.

```sh
kubectl config current-context
kubectl config view --minify
kubectl apply -f k8s/
kubectl rollout status deployment/paellaplayer-site
```

If the rollout stalls, check the Pod events and application logs.

```sh
kubectl describe pods -l app.kubernetes.io/name=paellaplayer-site
kubectl logs deployment/paellaplayer-site
```

### 3. Open and verify the site

```sh
kubectl port-forward service/paellaplayer-site 4321:80
```

Keep that command running and open the
[Vanilla Player tutorial](http://localhost:4321/tutorial/vanilla/) and the
[Dual Stream example](http://localhost:4321/player/dual-stream-f-t-c) to
verify that the deployment serves both prerendered and dynamic routes.

The Service forwards port `80` to Astro on port `4321` inside the cluster.
For public access, configure your cluster's Ingress or Gateway to route
traffic to the `paellaplayer-site` Service on port `80`.

## 👀 Want to learn more?

Check out [Starlight’s docs](https://starlight.astro.build/), read [the Astro documentation](https://docs.astro.build), or jump into the [Astro Discord server](https://astro.build/chat).
