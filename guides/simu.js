// Simulations interactives : on refait l'installation en cliquant soi-même, sur un faux écran.
// Chaque étape a une consigne et un élément à cliquer (data-cible). Un mauvais clic montre l'indice.
(function () {
	const LOGO = '../logo.svg';
	const ico = {
		dl: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0-5-5m5 5 5-5M4 21h16"/></svg>',
		fichier: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1d6fe0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M12 18v-6"/><path d="m9 15 3 3 3-3"/></svg>',
		cadenas: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#12a150" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
		bouclier: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d97706" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>',
		plus: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#dc6803" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M8 12h8"/><path d="M12 8v8"/></svg>',
		recharger: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>'
	};
	const appConnexion = `<div class="connexion-app"><img src="${LOGO}" alt=""><b>StockCG</b><span></span><span></span><b class="go">Se connecter</b></div>`;
	const barreTaches = `<div class="barre-taches"><span>🪟</span><span>🔍</span><span>📁</span><span>🌐</span><span class="heure">09:41</span></div>`;
	const statut = (clair) => `<div class="statut${clair ? ' clair' : ''}"><span>09:41</span><span>▂▄▆ 🔋</span></div>`;

	// ---------------- Scénarios ----------------
	const SCENARIOS = {
		windows: {
			couleur: '#1d6fe0',
			cadre: (c) => `<div class="pc">${c}${barreTaches}</div>`,
			etapes: [
				{
					consigne: 'Cliquez sur « Télécharger pour Windows »',
					aide: 'Sur le site StockCG, ouvert dans votre navigateur.',
					html: () => `<div class="win navigateur" style="inset:5% 6% 13% 6%"><div class="titre-win">🌐 StockCG<span class="ctrl">— ▢ ✕</span></div><div class="adresse-nav">${ico.cadenas}<span class="url">like2300.github.io/stockcg</span></div><div class="contenu-win"><div class="page-dl"><img src="${LOGO}" alt=""><h4>StockCG</h4><button class="gros-btn" style="background:#1d6fe0" data-cible>${ico.dl} Télécharger pour Windows</button></div></div></div>`
				},
				{
					consigne: 'Cliquez sur « Ouvrir le fichier »',
					aide: 'Le navigateur affiche le fichier téléchargé en haut à droite.',
					html: () => `<div class="win navigateur" style="inset:5% 6% 13% 6%"><div class="titre-win">🌐 StockCG<span class="ctrl">— ▢ ✕</span></div><div class="adresse-nav">${ico.cadenas}<span class="url">like2300.github.io/stockcg</span><span>⬇</span></div><div class="contenu-win"><div class="page-dl"><img src="${LOGO}" alt=""><h4>StockCG</h4></div></div><div class="bulle-dl"><div class="f">${ico.fichier}<div><b>StockCG_0.1.0_x64-setup.exe</b><small>2 Mo · Terminé</small></div></div><a class="lien-win" data-cible>Ouvrir le fichier</a></div></div>`
				},
				{
					consigne: 'Cliquez sur « Informations complémentaires »',
					aide: 'Cet écran bleu est normal pour une nouvelle application.',
					html: () => `<div class="smartscreen"><h4>Windows a protégé votre ordinateur</h4><p>Microsoft Defender SmartScreen a empêché le démarrage d'une application non reconnue. L'exécution de cette application peut mettre votre ordinateur en danger.</p><a class="lien-win" data-cible>Informations complémentaires</a><div class="boutons"><button class="btn-win">Ne pas exécuter</button></div></div>`
				},
				{
					consigne: 'Cliquez sur « Exécuter quand même »',
					aide: 'Le bouton apparaît après avoir cliqué sur « Informations complémentaires ».',
					html: () => `<div class="smartscreen"><h4>Windows a protégé votre ordinateur</h4><p>Application : StockCG_0.1.0_x64-setup.exe<br>Éditeur : Éditeur inconnu</p><div class="boutons"><button class="btn-win plein" data-cible>Exécuter quand même</button><button class="btn-win">Ne pas exécuter</button></div></div>`
				},
				{
					consigne: 'Cliquez sur « Suivant »',
					aide: "L'assistant d'installation de StockCG s'ouvre.",
					html: () => `<div class="win assistant"><div class="titre-win">Installation de StockCG<span class="ctrl">✕</span></div><div class="contenu-win"><div class="cote-assist"><img src="${LOGO}" alt=""></div><div class="droite"><h5>Bienvenue</h5><span>Cet assistant va installer StockCG sur votre ordinateur.</span><div class="bas"><button class="btn-assist bleu" data-cible>Suivant ›</button><button class="btn-assist">Annuler</button></div></div></div></div>`
				},
				{
					consigne: 'Cliquez sur « Installer »',
					aide: "Le dossier proposé convient, pas besoin de le changer.",
					html: () => `<div class="win assistant"><div class="titre-win">Installation de StockCG<span class="ctrl">✕</span></div><div class="contenu-win"><div class="cote-assist"><img src="${LOGO}" alt=""></div><div class="droite"><h5>Dossier d'installation</h5><span style="background:#f3f4f6;padding:5px 8px;border-radius:5px">C:\\Users\\Vous\\AppData\\Local\\StockCG</span><div class="bas"><button class="btn-assist">‹ Précédent</button><button class="btn-assist bleu" data-cible>Installer</button></div></div></div></div>`
				},
				{
					consigne: 'Installation en cours…',
					aide: 'Patientez quelques secondes.',
					auto: 1900,
					html: () => `<div class="win assistant"><div class="titre-win">Installation de StockCG<span class="ctrl">✕</span></div><div class="contenu-win"><div class="cote-assist"><img src="${LOGO}" alt=""></div><div class="droite"><h5>Installation</h5><span>Copie des fichiers…</span><div class="jauge"><i></i></div></div></div></div>`,
					apres: (s) => requestAnimationFrame(() => requestAnimationFrame(() => { const j = s.querySelector('.jauge i'); if (j) j.style.width = '100%'; }))
				},
				{
					consigne: 'Cliquez sur « Terminer »',
					aide: 'StockCG est installé.',
					html: () => `<div class="win assistant"><div class="titre-win">Installation de StockCG<span class="ctrl">✕</span></div><div class="contenu-win"><div class="cote-assist"><img src="${LOGO}" alt=""></div><div class="droite"><h5>Installation terminée ✅</h5><span>StockCG a été installé sur votre ordinateur.</span><div class="jauge"><i style="width:100%;transition:none"></i></div><div class="bas"><button class="btn-assist bleu" data-cible>Terminer</button></div></div></div></div>`
				},
				{
					consigne: "Double-cliquez sur l'icône StockCG du bureau",
					aide: 'Elle a été ajoutée sur le bureau et dans le menu Démarrer.',
					html: () => `<div class="icone-bureau" data-cible data-double><img src="${LOGO}" alt=""><span>StockCG</span></div><div class="icone-bureau secondaire"><span>🗑️</span>Corbeille</div>`
				},
				{
					fin: true,
					html: () => `<div class="win" style="inset:5% 6% 13% 6%"><div class="titre-win"><img src="${LOGO}" width="16" alt=""> StockCG<span class="ctrl">— ▢ ✕</span></div><div class="contenu-win"><div class="app-ouverte"><div class="menu-app"><i></i><i></i><i></i><i></i></div><div class="zone">${appConnexion}</div></div></div></div>`
				}
			]
		},

		android: {
			couleur: '#12a150',
			cadre: (c) => `<div class="tel-simu"><div class="ecran-simu">${c}</div></div>`,
			etapes: [
				{
					consigne: 'Touchez « Télécharger pour Android »',
					aide: 'Sur le site StockCG, ouvert dans Chrome sur le téléphone.',
					html: () => `${statut()}<div class="chrome-barre">${ico.cadenas}<span class="url">like2300.github.io/stockcg</span><span class="menu-pts">⋮</span></div><div class="page-tel"><img src="${LOGO}" alt=""><h4>StockCG</h4><button class="gros-btn" style="background:#fff;color:#0b6b31" data-cible>${ico.dl} Télécharger pour Android</button></div>`
				},
				{
					consigne: 'Touchez la notification « Téléchargement terminé »',
					aide: 'Elle apparaît en haut de l\'écran.',
					html: () => `${statut()}<div class="chrome-barre">${ico.cadenas}<span class="url">like2300.github.io/stockcg</span><span class="menu-pts">⋮</span></div><div class="page-tel"><img src="${LOGO}" alt=""><h4>StockCG</h4></div><div class="notif-tel" data-cible>${ico.fichier}<div><b>StockCG_0.1.0.apk</b><small>Téléchargement terminé · Toucher pour ouvrir</small></div></div>`
				},
				{
					consigne: 'Touchez « Paramètres »',
					aide: 'Android demande d\'autoriser Chrome à installer des applications.',
					html: () => `${statut()}<div class="page-tel"></div><div class="voile centre"><div class="dialogue-tel">${ico.bouclier}<h5>Pour votre sécurité, votre téléphone n'est pas autorisé à installer des applications inconnues provenant de cette source.</h5><div class="actions-tel"><button class="btn-tel">Annuler</button><button class="btn-tel" data-cible>Paramètres</button></div></div></div>`
				},
				{
					consigne: 'Activez « Autoriser cette source »',
					aide: 'Touchez l\'interrupteur pour le mettre en vert.',
					html: () => `${statut()}<div class="reglages"><div class="entete-reg"><span class="retour">←</span>Installer des applis inconnues</div><div class="app-reg"><span style="font-size:24px">🌐</span><b>Chrome</b></div><div class="ligne-reg"><span>Autoriser cette source</span><span class="inter" data-cible></span></div></div>`
				},
				{
					consigne: 'Touchez la flèche ← pour revenir',
					aide: 'L\'autorisation est activée.',
					html: () => `${statut()}<div class="reglages"><div class="entete-reg"><span class="retour" data-cible>←</span>Installer des applis inconnues</div><div class="app-reg"><span style="font-size:24px">🌐</span><b>Chrome</b></div><div class="ligne-reg"><span>Autoriser cette source</span><span class="inter on"></span></div></div>`
				},
				{
					consigne: 'Touchez « Installer »',
					aide: 'Android confirme que vous voulez installer StockCG.',
					html: () => `${statut()}<div class="page-tel"></div><div class="voile"><div class="feuille"><div style="display:flex;align-items:center;gap:10px"><img src="${LOGO}" width="40" style="border-radius:10px" alt=""><b style="font-size:16px">StockCG</b></div><span>Voulez-vous installer cette application ?</span><div class="actions-tel" style="display:flex;justify-content:flex-end;gap:6px"><button class="btn-tel">Annuler</button><button class="btn-tel plein" data-cible>Installer</button></div></div></div>`
				},
				{
					consigne: 'Installation…',
					aide: 'Patientez quelques secondes.',
					auto: 1800,
					html: () => `${statut()}<div class="page-tel"></div><div class="voile"><div class="feuille"><div style="display:flex;align-items:center;gap:10px"><img src="${LOGO}" width="40" style="border-radius:10px" alt=""><b style="font-size:16px">StockCG</b></div><span>Installation…</span><div class="jauge"><i></i></div></div></div>`,
					apres: (s) => requestAnimationFrame(() => requestAnimationFrame(() => { const j = s.querySelector('.jauge i'); if (j) j.style.width = '100%'; }))
				},
				{
					consigne: 'Touchez « Ouvrir »',
					aide: 'StockCG est installé ! L\'icône est aussi sur l\'écran d\'accueil.',
					html: () => `${statut()}<div class="page-tel"></div><div class="voile"><div class="feuille"><div style="display:flex;align-items:center;gap:10px"><img src="${LOGO}" width="40" style="border-radius:10px" alt=""><b style="font-size:16px">StockCG</b></div><span>✅ Application installée.</span><div style="display:flex;justify-content:flex-end;gap:6px"><button class="btn-tel">OK</button><button class="btn-tel plein" data-cible>Ouvrir</button></div></div></div>`
				},
				{
					fin: true,
					html: () => `${statut()}<div class="appli-tel"><div class="zone">${appConnexion}</div></div>`
				}
			]
		},

		web: {
			couleur: '#dc6803',
			cadre: (c) => `<div class="tel-simu"><div class="ecran-simu">${c}</div></div>`,
			etapes: [
				{
					consigne: 'Touchez la barre d\'adresse et allez sur stockcg.netlify.app',
					aide: 'Dans Chrome, sur votre téléphone.',
					html: () => `${statut()}<div class="chrome-barre"><span class="url" data-cible>🔍 stockcg.netlify.app</span><span class="menu-pts">⋮</span></div><div class="page-tel" style="background:#fff;color:#6b7280"><span style="font-size:40px">🌐</span>Nouvel onglet</div>`
				},
				{
					consigne: 'Touchez le menu ⋮ en haut à droite',
					aide: 'StockCG est ouvert. On va l\'ajouter à l\'écran d\'accueil.',
					html: () => `${statut()}<div class="chrome-barre">${ico.cadenas}<span class="url">stockcg.netlify.app</span><span class="menu-pts" data-cible>⋮</span></div><div class="appli-tel"><div class="zone">${appConnexion}</div></div>`
				},
				{
					consigne: 'Touchez « Ajouter à l\'écran d\'accueil »',
					aide: 'Sur iPhone : bouton Partager puis « Sur l\'écran d\'accueil ».',
					html: () => `${statut()}<div class="chrome-barre">${ico.cadenas}<span class="url">stockcg.netlify.app</span><span class="menu-pts">⋮</span></div><div class="appli-tel"><div class="zone">${appConnexion}</div></div><div class="menu-chrome"><div>Nouvel onglet</div><div>Historique</div><div>Partager…</div><div data-cible style="color:#dc6803;font-weight:700">${ico.plus} Ajouter à l'écran d'accueil</div><div>Paramètres</div></div>`
				},
				{
					consigne: 'Touchez « Ajouter »',
					aide: 'Le nom StockCG est déjà rempli.',
					html: () => `${statut()}<div class="appli-tel"></div><div class="voile centre"><div class="dialogue-tel"><h5>Ajouter à l'écran d'accueil</h5><div style="display:flex;align-items:center;gap:10px"><img src="${LOGO}" width="36" style="border-radius:9px" alt=""><span style="flex:1;border-bottom:2px solid #dc6803;padding:4px 0">StockCG</span></div><div class="actions-tel"><button class="btn-tel" style="color:#6b7280">Annuler</button><button class="btn-tel" style="color:#dc6803" data-cible>Ajouter</button></div></div></div>`
				},
				{
					consigne: 'Touchez l\'icône StockCG sur l\'écran d\'accueil',
					aide: 'Elle s\'ouvre comme une vraie application, même hors ligne.',
					html: () => `${statut(true)}<div class="accueil-tel"><div class="app-ico"><span>📞</span>Téléphone</div><div class="app-ico"><span>💬</span>Messages</div><div class="app-ico"><span>📷</span>Photos</div><div class="app-ico"><span>🌐</span>Chrome</div><div class="app-ico" data-cible><img src="${LOGO}" alt="">StockCG</div></div>`
				},
				{
					fin: true,
					html: () => `${statut()}<div class="appli-tel"><div class="zone">${appConnexion}</div></div>`
				}
			]
		},

		linux: {
			couleur: '#334155',
			cadre: (c) => `<div class="terminal"><div class="titre-term"><i style="background:#ef4444"></i><i style="background:#f59e0b"></i><i style="background:#22c55e"></i>&nbsp; Terminal</div><div class="ecran-term">${c}</div></div>`,
			etapes: [
				{
					consigne: 'Choisissez votre système',
					aide: 'Ubuntu, Debian et Mint utilisent le .deb.',
					html: () => `<span class="gris"># Quel est votre système ?</span>\n<div class="choix-format"><button data-cible>Ubuntu / Debian (.deb)</button><button>Fedora (.rpm)</button><button>Autre (AppImage)</button></div>`
				},
				{
					consigne: 'Appuyez sur Entrée pour lancer l\'installation',
					aide: 'Cette commande installe le fichier téléchargé.',
					html: () => `<span class="invite">vous@pc</span>:<span class="chemin">~/Téléchargements</span>$ sudo apt install ./StockCG_0.1.0_amd64.deb<span class="curseur"></span>\n<button class="touche-entree" data-cible>Entrée ↵</button>`
				},
				{
					consigne: 'Installation en cours…',
					aide: 'Le système installe StockCG.',
					auto: 2000,
					html: () => `<span class="invite">vous@pc</span>:<span class="chemin">~/Téléchargements</span>$ sudo apt install ./StockCG_0.1.0_amd64.deb\n<span class="gris">[sudo] Mot de passe de vous : ••••••••</span>\n<span class="journal"></span>`,
					apres: (s) => {
						const lignes = ['Lecture des listes de paquets… Fait', 'Les NOUVEAUX paquets suivants seront installés : stockcg', 'Dépaquetage de stockcg (0.1.0) …', 'Paramétrage de stockcg (0.1.0) …'];
						const j = s.querySelector('.journal');
						lignes.forEach((l, i) => setTimeout(() => { if (j) j.textContent += l + '\n'; }, 350 * (i + 1)));
					}
				},
				{
					consigne: 'Tapez « stockcg » puis Entrée pour lancer l\'application',
					aide: 'Ou cherchez StockCG dans le menu des applications.',
					html: () => `<span class="gris">Paramétrage de stockcg (0.1.0) … ✔</span>\n<span class="invite">vous@pc</span>:<span class="chemin">~</span>$ stockcg<span class="curseur"></span>\n<button class="touche-entree" data-cible>Entrée ↵</button>`
				},
				{
					fin: true,
					html: () => `<span class="invite">vous@pc</span>:<span class="chemin">~</span>$ stockcg\n<span class="gris">StockCG démarre…</span>\n\n<div class="app-ouverte" style="border-radius:10px;overflow:hidden;height:170px;white-space:normal"><div class="menu-app"><i></i><i></i><i></i></div><div class="zone">${appConnexion}</div></div>`
				}
			]
		}
	};

	// ---------------- Moteur ----------------
	function demarrer(bloc) {
		const sc = SCENARIOS[bloc.dataset.simu];
		if (!sc) return;
		const total = sc.etapes.filter((e) => !e.fin).length;
		bloc.innerHTML = `
			<div class="simu-tete"><h2>🎮 Essayez vous-même</h2><span class="badge-essai">Simulation — rien n'est installé</span>
				<button class="recommencer" type="button">${ico.recharger} Recommencer</button></div>
			<div class="consigne"><span class="pas" style="background:${sc.couleur}">1</span><div><p></p><small></small></div></div>
			<div class="barre-progres"><i style="background:${sc.couleur}"></i></div>
			<div class="simu"><div class="scene"></div></div>`;
		const scene = bloc.querySelector('.scene');
		const simu = bloc.querySelector('.simu');
		const pas = bloc.querySelector('.pas');
		const txt = bloc.querySelector('.consigne p');
		const aide = bloc.querySelector('.consigne small');
		const barre = bloc.querySelector('.barre-progres i');
		let i = 0, minuteur = null, indiceMinuteur = null;

		function afficher() {
			clearTimeout(minuteur); clearTimeout(indiceMinuteur);
			simu.classList.remove('indice');
			const e = sc.etapes[i];
			scene.innerHTML = sc.cadre(e.html());
			barre.style.width = `${Math.round((Math.min(i, total) / total) * 100)}%`;
			if (e.fin) {
				pas.textContent = '✓';
				txt.textContent = 'Bravo, StockCG est prêt !';
				aide.textContent = 'Vous savez maintenant installer l\'application. À vous de jouer sur votre appareil.';
				const cadre = scene.firstElementChild;
				const fin = document.createElement('div');
				fin.className = 'fin-simu';
				fin.innerHTML = '<span style="font-size:42px">🎉</span><b>Installation réussie !</b><span>Il ne reste qu\'à se connecter.</span><button type="button">Recommencer la simulation</button>';
				fin.querySelector('button').onclick = () => { i = 0; afficher(); };
				setTimeout(() => cadre.appendChild(fin), 900);
				return;
			}
			pas.textContent = i + 1;
			txt.textContent = e.consigne;
			aide.textContent = e.aide || '';
			if (e.apres) e.apres(scene);
			if (e.auto) { minuteur = setTimeout(suivant, e.auto); return; }
			// Indice automatique si rien ne se passe pendant 4 s
			indiceMinuteur = setTimeout(montrerIndice, 4000);
			const cible = scene.querySelector('[data-cible]');
			const evt = cible && cible.hasAttribute('data-double') ? 'dblclick' : 'click';
			if (cible) {
				cible.addEventListener(evt, (ev) => { ev.stopPropagation(); suivant(); });
				if (evt === 'dblclick') cible.addEventListener('click', (ev) => { ev.stopPropagation(); montrerIndice(); aide.textContent = 'Double-cliquez : deux clics rapides sur l\'icône.'; });
			}
		}
		function montrerIndice() {
			simu.classList.add('indice');
			const cible = scene.querySelector('[data-cible]');
			if (!cible || scene.querySelector('.main-pointeur')) return;
			const r = cible.getBoundingClientRect(), b = scene.getBoundingClientRect();
			const main = document.createElement('span');
			main.className = 'main-pointeur';
			main.textContent = '👆';
			main.style.left = `${r.left - b.left + r.width / 2}px`;
			main.style.top = `${r.top - b.top + r.height * 0.6}px`;
			scene.appendChild(main);
		}
		function suivant() { if (i < sc.etapes.length - 1) { i++; afficher(); } }
		// Mauvais clic : petite secousse et indice
		scene.addEventListener('click', (ev) => {
			if (ev.target.closest('[data-cible]') || ev.target.closest('.fin-simu')) return;
			if (sc.etapes[i].auto || sc.etapes[i].fin) return;
			const c = scene.firstElementChild;
			c.classList.remove('secoue'); void c.offsetWidth; c.classList.add('secoue');
			montrerIndice();
		});
		bloc.querySelector('.recommencer').onclick = () => { i = 0; afficher(); };
		window.addEventListener('resize', () => { const m = scene.querySelector('.main-pointeur'); if (m) { m.remove(); montrerIndice(); } });
		afficher();
	}
	document.querySelectorAll('[data-simu]').forEach(demarrer);
})();
