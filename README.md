# Baoyi Wang · Personal Homepage

Static academic homepage for **Baoyi Wang (汪宝怡)**, a master's student at Zhejiang University and an intern with the Qwen Code team at Alibaba Cloud.

Intended GitHub Pages URL: https://baoyiwang.github.io/

## Local preview

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Open http://127.0.0.1:4173/ . No build step or package installation is needed.

## Editing

- `index.html`: biography, publications, education, and current team.
- `styles.css`: typography, responsive layout, and figure hover effects.
- `script.js`: full-size paper figures, keyboard dismissal, and focus restoration.
- `assets/`: local photos, publication figures, and affiliation emblems.

English typography uses Trebuchet MS, with Helvetica/Arial fallbacks. Chinese uses the system sans-serif font. The site does not depend on remote fonts or third-party JavaScript.

On desktop, hovering over a paper figure enlarges it without changing the surrounding layout. Clicking opens the full-size image; Escape closes it. Mobile users can tap to open figures. Reduced-motion preferences are respected.

## GitHub Pages

Use a public repository named `BaoyiWang.github.io`. In **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/ (root)**, then save. The `.nojekyll` file serves the static source directly.

## Image credits

The personal photograph and AgenticVideoBench / IJCNN framework figures were provided by Baoyi Wang. The beach photograph uses conventional cropping, horizon correction, exposure adjustment, and mild sharpening.

Other research figures come from their public papers or project pages:

- Better Call Grep: https://arxiv.org/abs/2601.23254
- WideSWE: https://zju-aces-ise.github.io/WideSWE/
- StreamOPD: https://unix-ai-lab.github.io/StreamOPD/
- GRACE: https://arxiv.org/abs/2509.05980

Affiliation emblems:

- Zhejiang University: https://en.wikipedia.org/wiki/File:Zhejiang_University_Logo.svg
- Chongqing University visual identity: https://github.com/CQUtug/CQULogo
- Qwen: official icon from https://qwen.ai/
