.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1565 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1565 demo
grafico:
	./bin/ara1565 grafico > assets/grafico.svg
serve:
	./bin/ara1565 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1565 grafico > /tmp/ara1565-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1565-grafico-check.svg
	./bin/ara1565 demo > /dev/null
	./bin/ara1565 pick exemplo/preferences.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
