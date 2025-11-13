To create the script in Windows, run the following command:

```bash
docker run --rm -i -v ${PWD}:/app -w /app grafana/k6 new
```
To execute the script, run:

```bash
cat script.js | docker run --rm -i grafana/k6 run -
```

If you want to enable the web dashboard, use:

```bash
docker run --rm -it -p 5665:5665 -e K6_WEB_DASHBOARD=true -v "$(pwd):/app" -w /app  grafana/k6 run script.js
```