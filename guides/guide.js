// Liens directs vers les fichiers de la dernière version + apparition douce au défilement
(function () {
	const depot = 'like2300/stockcg';
	const pageVersions = `https://github.com/${depot}/releases/latest`;
	const mo = (o) => `${Math.max(1, Math.round(o / 1048576))} Mo`;
	const motifs = {
		windows: [/setup\.exe$/i, /\.exe$/i, /\.msi$/i],
		android: [/\.apk$/i],
		linux: [/\.AppImage$/i, /\.deb$/i]
	};
	function activer(cle, fichier) {
		const a = document.getElementById(`lien-${cle}`);
		if (!a) return;
		a.classList.remove('attente');
		a.href = fichier ? fichier.browser_download_url : pageVersions;
		const t = document.getElementById(`taille-${cle}`);
		if (t && fichier) t.textContent = `${fichier.name} · ${mo(fichier.size)}`;
	}
	if (document.querySelector('.dl.attente')) {
		fetch(`https://api.github.com/repos/${depot}/releases/latest`)
			.then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
			.then((rel) => {
				const f = rel.assets || [];
				for (const [cle, liste] of Object.entries(motifs)) {
					let trouve = null;
					for (const m of liste) { trouve = f.find((x) => m.test(x.name)); if (trouve) break; }
					activer(cle, trouve);
				}
			})
			.catch(() => Object.keys(motifs).forEach((c) => activer(c)));
	}
	const obs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('vu'); obs.unobserve(e.target); } }), { threshold: 0.1 });
	document.querySelectorAll('.apparait').forEach((el) => obs.observe(el));
})();
