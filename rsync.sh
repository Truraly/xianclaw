rm -rf .next
rsync -avzh truraly@10.9.2.41:/home/truraly/Desktop/hks260328/.next/standalone/ /wwww/hks0328/
rsync -avzh truraly@10.9.2.41:/home/truraly/Desktop/hks260328/.next/static /wwww/hks0328/.next/static
rsync -avzh truraly@10.9.2.41:/home/truraly/Desktop/hks260328/public /wwww/hks0328/public
# rsync -avzh truraly@10.9.2.41:/home/truraly/Desktop/hks260328/package.json /wwww/hks0328/package.json

rsync -avzh truraly@10.9.2.41:/home/truraly/Desktop/hks260328/.next  /wwww/hks0328/
rsync -avzh truraly@10.9.2.41:/home/truraly/Desktop/hks260328/next.config.js /wwww/hks0328/next.config.js
rsync -avzh truraly@10.9.2.41:/home/truraly/Desktop/hks260328/package.json /wwww/hks0328/package.json