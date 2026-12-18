.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1893 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1893 demo
grafico:
	./bin/ara1893 grafico assets/grafico.svg
serve:
	./bin/ara1893 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1893 grafico /tmp/ara1893-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1893-grafico-check.svg
	./bin/ara1893 demo > /dev/null
	./bin/ara1893 plan exemplo/parks.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
