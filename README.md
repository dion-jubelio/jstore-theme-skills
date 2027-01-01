# jstore-skills

Skill untuk membuat tema Jubelio Store. Sumber tunggal: ubah di repo ini, jangan di folder hasil instalasi.

| Skill | Tahap |
| :--- | :--- |
| `jstore-theme-research` | Riset & brief |
| `jstore-theme-design` | Desain kanvas & handoff |

## Pasang

```bash
npx skills add dion-jubelio/jstore-theme-skills -g -a claude-code codex -s '*' -y
```

Windows: tambahkan `--copy` jika symlink ditolak.

## Perbarui

```bash
npx skills update -g -y
npx skills update -g -y --discover   # sekaligus memasang skill baru dari repo ini
```
