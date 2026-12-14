#!/bin/sh
set -e
node site.mjs
mkdir -p site/latest
cp -r css json site/latest/
for TAG in $(git tag --list '[0-9]*.[0-9]*.[0-9]*'); do
	mkdir -p "site/$TAG"
	git archive "$TAG" $(git ls-tree --name-only "$TAG" css json) | tar -x -C "site/$TAG"
done
