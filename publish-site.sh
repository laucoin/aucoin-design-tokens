#!/bin/sh
set -e
KEPT_VERSIONS=5
node site.mjs
mkdir -p site/latest
cp -r css fonts json svg site/latest/
for TAG in $(git tag --list '[0-9]*.[0-9]*.[0-9]*' --sort=-version:refname | head -n "$KEPT_VERSIONS"); do
	mkdir -p "site/$TAG"
	git archive "$TAG" $(git ls-tree --name-only "$TAG" css fonts json svg) | tar -x -C "site/$TAG"
done
