# Anàlisi tècnica – Mini Pokédex

## Objectiu
Crear una aplicació web senzilla però completa que permeti consultar Pokémon de manera interactiva, aplicant coneixements de **React**, **gestió d’estat**, **disseny responsive** i **testing**.

---

## Arquitectura del projecte

L’aplicació està estructurada de forma modular dins de la carpeta `src/`:

src/
├─ api/ → connexió amb la PokeAPI
├─ components/ → components reutilitzables (Card, Loader, ErrorMessage...)
├─ context/ → gestió de favorits amb React Context API
├─ pages/ → vistes principals (Llista i Detall)
├─ assets/ → imatges i icones del projecte
├─ App.jsx → rutes i estructura principal
└─ main.jsx → punt d’entrada amb ReactDOM


---

## Funcionalitats principals

1. **Llista de Pokémon**
   - Consulta dades de la PokeAPI.
   - Mostra el nom, la imatge i els tipus.
   - Permet filtrar per tipus i cercar per nom.

2. **Favorits**
   - Gestió amb Context API.
   - Els Pokémon marcats com a favorits es desen automàticament a *localStorage*, mantenint-se encara que es recarregui la pàgina.


3. **Detall del Pokémon**
   - Mostra informació detallada: imatge oficial, tipus, alçada, pes, habilitats i estadístiques base.
   - Inclou un botó per tornar a la llista principal.

4. **Testing**
   - Proves amb Jest i React Testing Library.
   - Validació del renderitzat i del comportament dels components.

---

## Decisions tècniques

- **React Router DOM** per gestionar les rutes de manera senzilla.
- **Tailwind CSS** per agilitzar l’estil i garantir un disseny responsive.
- **Context API** per evitar el prop drilling i gestionar l’estat global dels favorits.
- **PokeAPI** com a font de dades oberta i fiable.

---

## Disseny i usabilitat

- **Responsive design** complet per a mòbil i escriptori.
- Paleta de colors suaus amb degradats inspirats en els tons de les Pokéballs.
- Components clars i llegibles, amb feedback visual.
- Enfocament en la simplicitat i l’accessibilitat.

---

## Millores futures

- Afegir **paginació** o càrrega infinita.
- Implementar **dark mode** automàtic.
- Crear una pàgina exclusiva de “Favorits”.
- Traduint el contingut de la PokeAPI al català.

---

## Conclusions

El projecte **Mini Pokédex** és una aplicació completa que integra consultes d’API, gestió d’estat, rutes i tests automatitzats.  
Demostra la capacitat d’aplicar conceptes front-end de manera pràctica i professional dins d’un entorn React modern.

---

Desenvolupat per **Angela Bello**, estudiant del bootcamp **FemCoders by Factoría F5** 💜  
Projecte realitzat per a la **Hackató Frontend 2025**.
