# Audit Front-Running

## Objectif
Démontrer l’attaque front-running sur une enchère vulnérable, puis proposer une version sécurisée utilisant le pattern **commit-reveal**.

## Étapes
1. **Déploiement** du contrat vulnérable `VulnerableAuction.sol`
2. **Script d’attaque** : l’attaquant sur-enchérit avec un gas plus élevé
3. **Test** : l’attaquant remporte l’enchère
4. **Correction** : `SecureAuction.sol` avec hash binding (commit-reveal)
5. **Test** : l’attaquant **ne peut plus** devancer la victime

## Résultats
- Tests **2 / 2 passants**
- Gas moyen : 48 k (vulnérable) vs 88 k (sécurisé)
- Outil : Hardhat 2.28 + Ethers.js

## Commandes
```bash
npx hardhat compile
npx hardhat test
npx hardhat run scripts/attack.js