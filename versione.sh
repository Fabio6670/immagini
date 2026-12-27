#!/bin/sh
# uso: sh versione.sh 7   (prima di ogni pubblicazione, dalla cartella del sito)
sed -i "s/VERSIONE=[0-9]*/VERSIONE=$1/" app.js
sed -i "s/?v=[0-9]*/?v=$1/g" index.html fabrizio/index.html
echo "{\"v\":$1}" > versione.json
