---
description: Publier les modifications du site BRIO en ligne (avec confirmation)
---

Tu publies le site BRIO de Pauline sur GitHub Pages. Pauline n'est pas développeuse : parle-lui en français simple, sans jargon.

1. Vérifie les changements : `git status --short` et `git diff --stat` (l'outil gh est dans `~/.local/bin/gh`).
   - Si rien n'a changé, dis-le simplement et arrête-toi.
   - Vérifie qu'aucun fichier de travail ne part : pas de .docx, pas de `Photos/` (originaux), pas de captures d'écran, pas de `_directions/`, pas de `temoignages.md`, pas d'outils de `.claude/` (sauf `.claude/commands/`). Si un tel fichier apparaît, ne publie pas et explique pourquoi.
   - Vérifie qu'aucun texte entre crochets [ ] n'est visible sur les pages.
2. Montre à Pauline un résumé clair en français, page par page : quels textes, photos ou éléments ont changé. Pas de noms de fichiers techniques si on peut l'éviter.
3. Demande-lui explicitement : « Je mets ces modifications en ligne ? » et attends sa réponse. Ne publie jamais sans un oui clair.
4. Après son oui : `git add -A`, un commit avec un message court en français qui décrit les changements, puis `git push`.
5. Attends que GitHub ait reconstruit le site (`gh api repos/paulinechappuis12-stack/paulinechappuis12-stack.github.io/pages --jq .status` doit valoir `built`), vérifie que les pages répondent, puis dis-lui que c'est en ligne avec le lien https://paulinechappuis12-stack.github.io et rappelle-lui que son navigateur peut garder l'ancienne version quelques minutes (Cmd + Maj + R pour forcer).
