"use strict";
var GongZhu = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // ../shared/dist/types.js
  var require_types = __commonJS({
    "../shared/dist/types.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.PunishmentSeverity = exports.PunishmentType = exports.GamePhase = exports.DeckMode = exports.SellMode = exports.SpecialCard = exports.Rank = exports.Suit = void 0;
      var Suit;
      (function(Suit2) {
        Suit2["Spades"] = "S";
        Suit2["Hearts"] = "H";
        Suit2["Diamonds"] = "D";
        Suit2["Clubs"] = "C";
      })(Suit || (exports.Suit = Suit = {}));
      var Rank;
      (function(Rank2) {
        Rank2[Rank2["Two"] = 2] = "Two";
        Rank2[Rank2["Three"] = 3] = "Three";
        Rank2[Rank2["Four"] = 4] = "Four";
        Rank2[Rank2["Five"] = 5] = "Five";
        Rank2[Rank2["Six"] = 6] = "Six";
        Rank2[Rank2["Seven"] = 7] = "Seven";
        Rank2[Rank2["Eight"] = 8] = "Eight";
        Rank2[Rank2["Nine"] = 9] = "Nine";
        Rank2[Rank2["Ten"] = 10] = "Ten";
        Rank2[Rank2["Jack"] = 11] = "Jack";
        Rank2[Rank2["Queen"] = 12] = "Queen";
        Rank2[Rank2["King"] = 13] = "King";
        Rank2[Rank2["Ace"] = 14] = "Ace";
      })(Rank || (exports.Rank = Rank = {}));
      var SpecialCard2;
      (function(SpecialCard3) {
        SpecialCard3["Pig"] = "PIG";
        SpecialCard3["Sheep"] = "SHEEP";
        SpecialCard3["Transformer"] = "TRANS";
        SpecialCard3["HeartAce"] = "HA";
      })(SpecialCard2 || (exports.SpecialCard = SpecialCard2 = {}));
      var SellMode2;
      (function(SellMode3) {
        SellMode3["None"] = "NONE";
        SellMode3["Open"] = "OPEN";
        SellMode3["Hidden"] = "HIDDEN";
      })(SellMode2 || (exports.SellMode = SellMode2 = {}));
      var DeckMode2;
      (function(DeckMode3) {
        DeckMode3["Single"] = "SINGLE";
        DeckMode3["Double"] = "DOUBLE";
      })(DeckMode2 || (exports.DeckMode = DeckMode2 = {}));
      var GamePhase2;
      (function(GamePhase3) {
        GamePhase3["Waiting"] = "WAITING";
        GamePhase3["Selling"] = "SELLING";
        GamePhase3["Playing"] = "PLAYING";
        GamePhase3["RoundEnd"] = "ROUND_END";
        GamePhase3["GameOver"] = "GAME_OVER";
      })(GamePhase2 || (exports.GamePhase = GamePhase2 = {}));
      var PunishmentType2;
      (function(PunishmentType3) {
        PunishmentType3["Sticker"] = "STICKER";
        PunishmentType3["NoseScratch"] = "NOSE";
        PunishmentType3["PushUp"] = "PUSHUP";
        PunishmentType3["PalmSlap"] = "PALM";
      })(PunishmentType2 || (exports.PunishmentType = PunishmentType2 = {}));
      var PunishmentSeverity;
      (function(PunishmentSeverity2) {
        PunishmentSeverity2["Light"] = "LIGHT";
        PunishmentSeverity2["Medium"] = "MEDIUM";
        PunishmentSeverity2["Heavy"] = "HEAVY";
      })(PunishmentSeverity || (exports.PunishmentSeverity = PunishmentSeverity = {}));
    }
  });

  // ../shared/dist/deck.js
  var require_deck = __commonJS({
    "../shared/dist/deck.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.createSingleDeck = createSingleDeck;
      exports.createDeck = createDeck;
      exports.shuffleDeck = shuffleDeck;
      exports.dealCards = dealCards;
      exports.sortHand = sortHand;
      exports.getSpecialCard = getSpecialCard2;
      exports.isSellable = isSellable2;
      exports.compareSameSuit = compareSameSuit;
      exports.beats = beats;
      exports.getHeartScore = getHeartScore;
      exports.isScoringCard = isScoringCard;
      exports.cardDisplayName = cardDisplayName2;
      exports.cardsPerPlayer = cardsPerPlayer;
      exports.totalTricks = totalTricks;
      exports.findClubTwoOwner = findClubTwoOwner;
      exports.findFirstPigWinner = findFirstPigWinner;
      exports.findPairsInHand = findPairsInHand;
      exports.isPair = isPair;
      var types_1 = require_types();
      var SUITS = [types_1.Suit.Spades, types_1.Suit.Hearts, types_1.Suit.Diamonds, types_1.Suit.Clubs];
      var RANKS = [
        types_1.Rank.Two,
        types_1.Rank.Three,
        types_1.Rank.Four,
        types_1.Rank.Five,
        types_1.Rank.Six,
        types_1.Rank.Seven,
        types_1.Rank.Eight,
        types_1.Rank.Nine,
        types_1.Rank.Ten,
        types_1.Rank.Jack,
        types_1.Rank.Queen,
        types_1.Rank.King,
        types_1.Rank.Ace
      ];
      function createSingleDeck(deckIndex = 0) {
        const cards = [];
        for (const suit of SUITS) {
          for (const rank of RANKS) {
            cards.push({
              id: `${suit}${rank}_d${deckIndex}`,
              suit,
              rank,
              deckIndex
            });
          }
        }
        return cards;
      }
      function createDeck(mode) {
        if (mode === types_1.DeckMode.Single) {
          return createSingleDeck(0);
        }
        return [...createSingleDeck(0), ...createSingleDeck(1)];
      }
      function shuffleDeck(cards, rng = Math.random) {
        const deck = [...cards];
        for (let i = deck.length - 1; i > 0; i--) {
          const j = Math.floor(rng() * (i + 1));
          [deck[i], deck[j]] = [deck[j], deck[i]];
        }
        return deck;
      }
      function dealCards(deck) {
        const hands = [[], [], [], []];
        deck.forEach((card, i) => {
          hands[i % 4].push(card);
        });
        for (const hand of hands) {
          sortHand(hand);
        }
        return hands;
      }
      function sortHand(hand) {
        const suitOrder = {
          [types_1.Suit.Spades]: 0,
          [types_1.Suit.Hearts]: 1,
          [types_1.Suit.Diamonds]: 2,
          [types_1.Suit.Clubs]: 3
        };
        hand.sort((a, b) => {
          if (suitOrder[a.suit] !== suitOrder[b.suit]) {
            return suitOrder[a.suit] - suitOrder[b.suit];
          }
          return b.rank - a.rank;
        });
      }
      function getSpecialCard2(card) {
        if (card.suit === types_1.Suit.Spades && card.rank === types_1.Rank.Queen)
          return types_1.SpecialCard.Pig;
        if (card.suit === types_1.Suit.Diamonds && card.rank === types_1.Rank.Jack)
          return types_1.SpecialCard.Sheep;
        if (card.suit === types_1.Suit.Clubs && card.rank === types_1.Rank.Ten)
          return types_1.SpecialCard.Transformer;
        if (card.suit === types_1.Suit.Hearts && card.rank === types_1.Rank.Ace)
          return types_1.SpecialCard.HeartAce;
        return null;
      }
      function isSellable2(card) {
        return getSpecialCard2(card) !== null;
      }
      function compareSameSuit(a, b) {
        return a.rank - b.rank;
      }
      function beats(a, b, leadSuit) {
        if (a.suit === b.suit && a.suit === leadSuit) {
          return compareSameSuit(a, b);
        }
        if (a.suit === leadSuit && b.suit !== leadSuit)
          return 1;
        if (a.suit !== leadSuit && b.suit === leadSuit)
          return -1;
        return 0;
      }
      function getHeartScore(card) {
        if (card.suit !== types_1.Suit.Hearts)
          return 0;
        switch (card.rank) {
          case types_1.Rank.Ace:
            return -50;
          case types_1.Rank.King:
            return -40;
          case types_1.Rank.Queen:
            return -30;
          case types_1.Rank.Jack:
            return -20;
          case types_1.Rank.Ten:
          case types_1.Rank.Nine:
          case types_1.Rank.Eight:
          case types_1.Rank.Seven:
          case types_1.Rank.Six:
          case types_1.Rank.Five:
            return -10;
          default:
            return 0;
        }
      }
      function isScoringCard(card) {
        if (card.suit === types_1.Suit.Hearts)
          return true;
        return getSpecialCard2(card) !== null;
      }
      function cardDisplayName2(card) {
        const rankNames = {
          2: "2",
          3: "3",
          4: "4",
          5: "5",
          6: "6",
          7: "7",
          8: "8",
          9: "9",
          10: "10",
          11: "J",
          12: "Q",
          13: "K",
          14: "A"
        };
        const suitNames = {
          [types_1.Suit.Spades]: "\u2660",
          [types_1.Suit.Hearts]: "\u2665",
          [types_1.Suit.Diamonds]: "\u2666",
          [types_1.Suit.Clubs]: "\u2663"
        };
        const special = getSpecialCard2(card);
        if (special === types_1.SpecialCard.Pig)
          return "\u{1F437}\u732A";
        if (special === types_1.SpecialCard.Sheep)
          return "\u{1F411}\u7F8A";
        if (special === types_1.SpecialCard.Transformer)
          return "\u26A1\u53D8\u538B\u5668";
        return `${suitNames[card.suit]}${rankNames[card.rank]}`;
      }
      function cardsPerPlayer(mode) {
        return mode === types_1.DeckMode.Single ? 13 : 26;
      }
      function totalTricks(mode) {
        return cardsPerPlayer(mode);
      }
      function findClubTwoOwner(players) {
        for (let i = 0; i < players.length; i++) {
          for (const card of players[i].hand) {
            if (card.suit === types_1.Suit.Clubs && card.rank === types_1.Rank.Two)
              return i;
          }
        }
        return 0;
      }
      function findFirstPigWinner(players) {
        return null;
      }
      function findPairsInHand(hand) {
        const pairs = [];
        const suitMap = /* @__PURE__ */ new Map();
        for (const card of hand) {
          const key = `${card.suit}_${card.rank}`;
          if (!suitMap.has(key))
            suitMap.set(key, []);
          suitMap.get(key).push(card);
        }
        for (const [, cards] of suitMap) {
          if (cards.length === 2) {
            pairs.push([cards[0], cards[1]]);
          }
        }
        return pairs;
      }
      function isPair(a, b) {
        return a.suit === b.suit && a.rank === b.rank && a.id !== b.id;
      }
    }
  });

  // ../shared/dist/scoring.js
  var require_scoring = __commonJS({
    "../shared/dist/scoring.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.getSellMultiplier = getSellMultiplier;
      exports.getSpecialBaseScore = getSpecialBaseScore;
      exports.hasHeartAceOpenSell = hasHeartAceOpenSell;
      exports.getEffectiveHeartScore = getEffectiveHeartScore;
      exports.calcTransformerScore = calcTransformerScore;
      exports.findSellRecord = findSellRecord;
      exports.isFullSweep = isFullSweep;
      exports.isSmallSweep = isSmallSweep;
      exports.calcPlayerRawScore = calcPlayerRawScore;
      exports.normalizeScores = normalizeScores;
      exports.calcAllScores = calcAllScores;
      exports.describePlayerScore = describePlayerScore;
      exports.specialGroupMultiplier = specialGroupMultiplier;
      exports.heartScoreMultiplier = heartScoreMultiplier;
      var types_1 = require_types();
      var deck_1 = require_deck();
      function getSellMultiplier(mode, settings) {
        if (mode === types_1.SellMode.None)
          return 1;
        if (!settings.allowHiddenSell) {
          return mode === types_1.SellMode.Open ? 2 : 1;
        }
        if (mode === types_1.SellMode.Open)
          return 4;
        if (mode === types_1.SellMode.Hidden)
          return 2;
        return 1;
      }
      function getSpecialBaseScore(type) {
        switch (type) {
          case types_1.SpecialCard.Pig:
            return -100;
          case types_1.SpecialCard.Sheep:
            return 100;
          case types_1.SpecialCard.Transformer:
            return 0;
          case types_1.SpecialCard.HeartAce:
            return 0;
          default:
            return 0;
        }
      }
      function soldMultiplierOf(card, allPlayers, settings) {
        const sr = findSellRecord(allPlayers, card);
        if (!sr || sr.mode === types_1.SellMode.None)
          return 1;
        return getSellMultiplier(sr.mode, settings);
      }
      function specialGroupMultiplier(allPlayers, settings, special) {
        let mult = 1;
        for (const p of allPlayers) {
          for (const sr of p.sellRecords) {
            if (sr.mode === types_1.SellMode.None)
              continue;
            if ((0, deck_1.getSpecialCard)(sr.card) === special)
              mult *= getSellMultiplier(sr.mode, settings);
          }
        }
        return mult;
      }
      function heartScoreMultiplier(players, settings) {
        return specialGroupMultiplier(players, settings || { allowHiddenSell: false }, types_1.SpecialCard.HeartAce);
      }
      function hasHeartAceOpenSell(players) {
        return heartScoreMultiplier(players, { allowHiddenSell: false }) > 1;
      }
      function getEffectiveHeartScore(card, heartMultiplier) {
        let score = (0, deck_1.getHeartScore)(card);
        if (card.suit === "H" && heartMultiplier > 1)
          score *= heartMultiplier;
        return score;
      }
      function collectedScoreWithoutTransformer(player, allPlayers, settings) {
        let score = 0;
        const heartMult = heartScoreMultiplier(allPlayers, settings);
        for (const card of player.collected) {
          const special = (0, deck_1.getSpecialCard)(card);
          if (special === types_1.SpecialCard.Transformer)
            continue;
          if (special === types_1.SpecialCard.Pig || special === types_1.SpecialCard.Sheep) {
            score += getSpecialBaseScore(special) * specialGroupMultiplier(allPlayers, settings, special);
          } else if (card.suit === "H") {
            score += getEffectiveHeartScore(card, heartMult);
          }
        }
        return score;
      }
      function scoreBeforeTransformer(player, allPlayers, settings) {
        let score = collectedScoreWithoutTransformer(player, allPlayers, settings);
        const isDouble = settings.deckMode === types_1.DeckMode.Double;
        const requiredHearts = isDouble ? 26 : 13;
        const hearts = player.collected.filter((c) => c.suit === "H");
        if (hearts.length === requiredHearts) {
          let heartScore = 0;
          const heartMult = heartScoreMultiplier(allPlayers, settings);
          for (const card of hearts)
            heartScore += getEffectiveHeartScore(card, heartMult);
          score = score - heartScore + (isDouble ? 400 : 200) * heartMult;
        }
        return score;
      }
      function calcTransformerScore(player, allPlayers, settings) {
        const transformers = player.collected.filter((c) => (0, deck_1.getSpecialCard)(c) === types_1.SpecialCard.Transformer);
        if (transformers.length === 0)
          return 0;
        let sellProduct = 1;
        for (const card of transformers)
          sellProduct *= soldMultiplierOf(card, allPlayers, settings);
        const hasOtherScoring = player.collected.some((c) => (0, deck_1.getSpecialCard)(c) !== types_1.SpecialCard.Transformer && (0, deck_1.isScoringCard)(c));
        if (!hasOtherScoring) {
          let bonus = 50;
          if (transformers.length > 1)
            bonus *= Math.pow(2, transformers.length - 1);
          return bonus * sellProduct;
        }
        const otherScore = scoreBeforeTransformer(player, allPlayers, settings);
        const multiplier = Math.pow(2, transformers.length) * sellProduct;
        return otherScore * (multiplier - 1);
      }
      function findSellRecord(players, card) {
        for (const p of players) {
          for (const sr of p.sellRecords) {
            if (sr.card.id === card.id)
              return sr;
          }
        }
        return null;
      }
      function isFullSweep(player, deckMode) {
        const hasPig = player.collected.some((c) => (0, deck_1.getSpecialCard)(c) === types_1.SpecialCard.Pig);
        const hasSheep = player.collected.some((c) => (0, deck_1.getSpecialCard)(c) === types_1.SpecialCard.Sheep);
        const hasTrans = player.collected.some((c) => (0, deck_1.getSpecialCard)(c) === types_1.SpecialCard.Transformer);
        const heartCount = player.collected.filter((c) => c.suit === "H").length;
        const requiredHearts = deckMode === types_1.DeckMode.Double ? 26 : 13;
        return hasPig && hasSheep && hasTrans && heartCount >= requiredHearts;
      }
      function isSmallSweep(player, deckMode) {
        const heartCount = player.collected.filter((c) => c.suit === "H").length;
        const requiredHearts = deckMode === types_1.DeckMode.Double ? 26 : 13;
        if (heartCount < requiredHearts)
          return false;
        return !isFullSweep(player, deckMode);
      }
      function calcPlayerRawScore(player, allPlayers, settings) {
        let score = scoreBeforeTransformer(player, allPlayers, settings);
        const isDouble = settings.deckMode === types_1.DeckMode.Double;
        const requiredHearts = isDouble ? 26 : 13;
        const hearts = player.collected.filter((c) => c.suit === "H");
        const heartMult = heartScoreMultiplier(allPlayers, settings);
        score += calcTransformerScore(player, allPlayers, settings);
        if (isFullSweep(player, settings.deckMode)) {
          let sweepScore = isDouble ? 1600 : 800;
          let sweepMultiplier = 1;
          sweepMultiplier *= specialGroupMultiplier(allPlayers, settings, types_1.SpecialCard.Pig);
          sweepMultiplier *= specialGroupMultiplier(allPlayers, settings, types_1.SpecialCard.Sheep);
          const transformers = player.collected.filter((c) => (0, deck_1.getSpecialCard)(c) === types_1.SpecialCard.Transformer);
          for (const card of transformers)
            sweepMultiplier *= soldMultiplierOf(card, allPlayers, settings);
          if (hearts.length === requiredHearts)
            sweepMultiplier *= heartMult;
          return sweepScore * sweepMultiplier;
        }
        return score;
      }
      function signedLabel(score) {
        if (score > 0)
          return "\u5956\u52B1 +" + score;
        if (score < 0)
          return "\u60E9\u7F5A " + score;
        return "0";
      }
      function describePlayerScore(player, allPlayers, settings) {
        const heartMult = heartScoreMultiplier(allPlayers, settings);
        const pigMult = specialGroupMultiplier(allPlayers, settings, types_1.SpecialCard.Pig);
        const sheepMult = specialGroupMultiplier(allPlayers, settings, types_1.SpecialCard.Sheep);
        let hearts = 0;
        let pig = 0;
        let sheep = 0;
        const lines = [];
        for (const card of player.collected) {
          const special = (0, deck_1.getSpecialCard)(card);
          if (special === types_1.SpecialCard.Pig) {
            const value = getSpecialBaseScore(special) * pigMult;
            pig += value;
            lines.push({ card, value, kind: "penalty" });
          } else if (special === types_1.SpecialCard.Sheep) {
            const value = getSpecialBaseScore(special) * sheepMult;
            sheep += value;
            lines.push({ card, value, kind: "reward" });
          } else if (card.suit === "H") {
            const value = getEffectiveHeartScore(card, heartMult);
            hearts += value;
            lines.push({ card, value, kind: value < 0 ? "penalty" : "none" });
          } else if (special === types_1.SpecialCard.Transformer) {
            lines.push({ card, value: 0, kind: "transformer" });
          }
        }
        const transformer = calcTransformerScore(player, allPlayers, settings);
        const raw = calcPlayerRawScore(player, allPlayers, settings);
        const penalty = (pig < 0 ? pig : 0) + (hearts < 0 ? hearts : 0) + (transformer < 0 ? transformer : 0);
        const reward = (sheep > 0 ? sheep : 0) + (hearts > 0 ? hearts : 0) + (transformer > 0 ? transformer : 0);
        return {
          hearts,
          pig,
          sheep,
          transformer,
          raw,
          penalty,
          reward,
          lines,
          heartsLabel: signedLabel(hearts),
          pigLabel: signedLabel(pig),
          sheepLabel: signedLabel(sheep),
          transformerLabel: transformer === 0 ? "0" : signedLabel(transformer)
        };
      }
      function normalizeScores(rawScores) {
        return rawScores.map((raw, i) => {
          const others = rawScores.reduce((sum, s, j) => j !== i ? sum + s : sum, 0);
          return raw - others / 3;
        });
      }
      function calcAllScores(players, settings) {
        const raw = players.map((p) => calcPlayerRawScore(p, players, settings));
        const scaled = settings.deckMode === types_1.DeckMode.Single ? raw.map((r) => r * 12) : raw;
        const normalized = normalizeScores(scaled);
        players.forEach((p, i) => {
          p.rawScore = scaled[i];
          p.normalizedScore = normalized[i];
        });
        return { raw: scaled, normalized };
      }
    }
  });

  // ../shared/dist/rules.js
  var require_rules = __commonJS({
    "../shared/dist/rules.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.getThresholds = getThresholds;
      exports.detectPigSheepAlliance = detectPigSheepAlliance;
      exports.calcTeamScores = calcTeamScores;
      exports.checkWinLoss = checkWinLoss;
      exports.getRoundLoser = getRoundLoser;
      exports.calcCreditPenalty = calcCreditPenalty;
      var types_1 = require_types();
      var deck_1 = require_deck();
      function getThresholds(settings) {
        if (settings.deckMode === types_1.DeckMode.Double) {
          return { win: 2e3, lose: -2e3 };
        }
        if (!settings.allowHiddenSell) {
          return { win: 1e3, lose: -1e3 };
        }
        return { win: 2e3, lose: -2e3 };
      }
      function detectPigSheepAlliance(players, settings) {
        if (settings.deckMode !== types_1.DeckMode.Single || !settings.allowHiddenSell) {
          return null;
        }
        let pigSeller = null;
        let sheepSeller = null;
        for (const p of players) {
          for (const sr of p.sellRecords) {
            if (sr.mode !== types_1.SellMode.Hidden)
              continue;
            const special = (0, deck_1.getSpecialCard)(sr.card);
            if (special === types_1.SpecialCard.Pig)
              pigSeller = p.id;
            if (special === types_1.SpecialCard.Sheep)
              sheepSeller = p.id;
          }
        }
        if (pigSeller === null || sheepSeller === null)
          return null;
        const teamA = [.../* @__PURE__ */ new Set([pigSeller, sheepSeller])];
        const teamB = players.filter((p) => !teamA.includes(p.id)).map((p) => p.id);
        return { active: true, teamA, teamB };
      }
      function calcTeamScores(players, alliance) {
        const scoreMap = new Map(players.map((p) => [p.id, p.normalizedScore]));
        const teamA = alliance.teamA.reduce((s, id) => s + (scoreMap.get(id) ?? 0), 0);
        const teamB = alliance.teamB.reduce((s, id) => s + (scoreMap.get(id) ?? 0), 0);
        return { teamA, teamB };
      }
      function checkWinLoss(players, settings, cumulativeScores) {
        const thresholds = getThresholds(settings);
        const totalScores = cumulativeScores ?? players.map((p) => p.normalizedScore);
        const alliance = detectPigSheepAlliance(players, settings);
        if (alliance?.active) {
          const teamScores = calcTeamScores(players.map((p, i) => ({ ...p, normalizedScore: totalScores[i] })), alliance);
          if (teamScores.teamA >= thresholds.win) {
            return {
              gameOver: true,
              winners: alliance.teamA,
              losers: alliance.teamB,
              reason: "\u732A\u7F8A\u4E00\u5BB6\uFF1AA\u65B9\u65B9\u603B\u5206\u8FBE\u5230\u83B7\u80DC\u6761\u4EF6",
              byTeam: true
            };
          }
          if (teamScores.teamA <= thresholds.lose) {
            return {
              gameOver: true,
              winners: alliance.teamB,
              losers: alliance.teamA,
              reason: "\u732A\u7F8A\u4E00\u5BB6\uFF1AA\u65B9\u65B9\u603B\u5206\u8FBE\u5230\u544A\u8D1F\u6761\u4EF6",
              byTeam: true
            };
          }
          if (teamScores.teamB >= thresholds.win) {
            return {
              gameOver: true,
              winners: alliance.teamB,
              losers: alliance.teamA,
              reason: "\u732A\u7F8A\u4E00\u5BB6\uFF1AB\u65B9\u65B9\u603B\u5206\u8FBE\u5230\u83B7\u80DC\u6761\u4EF6",
              byTeam: true
            };
          }
          if (teamScores.teamB <= thresholds.lose) {
            return {
              gameOver: true,
              winners: alliance.teamA,
              losers: alliance.teamB,
              reason: "\u732A\u7F8A\u4E00\u5BB6\uFF1AB\u65B9\u65B9\u603B\u5206\u8FBE\u5230\u544A\u8D1F\u6761\u4EF6",
              byTeam: true
            };
          }
          return { gameOver: false, winners: [], losers: [], reason: "", byTeam: true };
        }
        for (let i = 0; i < 4; i++) {
          if (totalScores[i] >= thresholds.win) {
            return {
              gameOver: true,
              winners: [i],
              losers: [0, 1, 2, 3].filter((j) => j !== i),
              reason: `${players[i].name}\u7D2F\u8BA1\u5206\u8FBE\u5230${thresholds.win}\uFF0C\u83B7\u80DC`,
              byTeam: false
            };
          }
          if (totalScores[i] <= thresholds.lose) {
            return {
              gameOver: true,
              winners: [0, 1, 2, 3].filter((j) => j !== i),
              losers: [i],
              reason: `${players[i].name}\u7D2F\u8BA1\u5206\u8FBE\u5230${thresholds.lose}\uFF0C\u544A\u8D1F`,
              byTeam: false
            };
          }
        }
        return { gameOver: false, winners: [], losers: [], reason: "", byTeam: false };
      }
      function getRoundLoser(players, winLoss) {
        if (winLoss.losers.length === 1)
          return winLoss.losers[0];
        let minScore = Infinity;
        let loser = 0;
        for (const p of players) {
          if (p.normalizedScore < minScore) {
            minScore = p.normalizedScore;
            loser = p.id;
          }
        }
        return loser;
      }
      function calcCreditPenalty(severity, type) {
        const base = severity === "LIGHT" ? 30 : severity === "MEDIUM" ? 50 : 80;
        switch (type) {
          case "normal":
            return -base;
          case "abnormal":
            return -base * 2;
          case "severe":
            return -base * 3;
          case "disconnect":
            return -base * 2;
          default:
            return -base;
        }
      }
    }
  });

  // ../shared/dist/gameEngine.js
  var require_gameEngine = __commonJS({
    "../shared/dist/gameEngine.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.createDefaultSettings = createDefaultSettings2;
      exports.createPlayers = createPlayers;
      exports.initGame = initGame2;
      exports.nextPlayer = nextPlayer;
      exports.sellCard = sellCard2;
      exports.finishSelling = finishSelling2;
      exports.getValidPlays = getValidPlays2;
      exports.playCard = playCard2;
      exports.playCards = playCards;
      exports.determineTrickWinner = determineTrickWinner;
      exports.startNewRound = startNewRound2;
      exports.skipAllSelling = skipAllSelling;
      exports.serializeForPlayer = serializeForPlayer;
      exports.revealAllHiddenSells = revealAllHiddenSells2;
      var types_1 = require_types();
      var deck_1 = require_deck();
      var scoring_1 = require_scoring();
      var rules_1 = require_rules();
      var gameIdCounter = 0;
      function createDefaultSettings2() {
        return {
          deckMode: types_1.DeckMode.Single,
          allowHiddenSell: false,
          clockwise: false,
          funPunishment: true,
          creditPunishment: true,
          punishmentSeverity: types_1.PunishmentSeverity.Medium,
          winThreshold: 1e3,
          loseThreshold: -1e3
        };
      }
      function createPlayers(names, aiFlags) {
        return names.map((name, id) => ({
          id,
          name,
          isAI: aiFlags[id] ?? false,
          isOnline: true,
          hand: [],
          collected: [],
          sellRecords: [],
          rawScore: 0,
          normalizedScore: 0,
          cumulativeScore: 0,
          teamId: null,
          credits: 1e3,
          avatar: null,
          characterId: null,
          firstPigWinner: null,
          sellingFinished: false
        }));
      }
      function initGame2(playerNames, aiFlags, settings) {
        const fullSettings = { ...createDefaultSettings2(), ...settings };
        const thresholds = (0, rules_1.getThresholds)(fullSettings);
        fullSettings.winThreshold = thresholds.win;
        fullSettings.loseThreshold = thresholds.lose;
        const deck = (0, deck_1.shuffleDeck)((0, deck_1.createDeck)(fullSettings.deckMode));
        const hands = (0, deck_1.dealCards)(deck);
        const players = createPlayers(playerNames, aiFlags);
        players.forEach((p, i) => {
          p.hand = hands[i];
          p.collected = [];
          p.sellRecords = [];
          p.rawScore = 0;
          p.normalizedScore = 0;
          p.sellingFinished = false;
        });
        const leadPlayer = (0, deck_1.findClubTwoOwner)(players);
        return {
          id: `game_${++gameIdCounter}`,
          phase: types_1.GamePhase.Selling,
          settings: fullSettings,
          players,
          deck,
          currentPlayer: 0,
          leadPlayer,
          tricks: [],
          currentTrick: null,
          alliance: null,
          roundNumber: 1,
          winnerIds: [],
          loserIds: [],
          gameOverReason: "",
          totalGames: 0,
          cumulativeScores: [0, 0, 0, 0],
          finalCumulativeScores: [0, 0, 0, 0],
          lastPigWinnerId: null
        };
      }
      function nextPlayer(current, clockwise) {
        return clockwise ? (current + 1) % 4 : (current + 3) % 4;
      }
      function sellCard2(state2, playerId, cardId, mode) {
        if (state2.phase !== types_1.GamePhase.Selling) {
          return { success: false, error: "\u5F53\u524D\u4E0D\u5728\u5356\u724C\u9636\u6BB5" };
        }
        const player = state2.players[playerId];
        const cardIndex = player.hand.findIndex((c) => c.id === cardId);
        if (cardIndex === -1) {
          return { success: false, error: "\u624B\u724C\u4E2D\u6CA1\u6709\u8BE5\u724C" };
        }
        const card = player.hand[cardIndex];
        if (!(0, deck_1.isSellable)(card)) {
          return { success: false, error: "\u8BE5\u724C\u4E0D\u53EF\u5356" };
        }
        if (mode === types_1.SellMode.Hidden && !state2.settings.allowHiddenSell) {
          return { success: false, error: "\u672A\u5F00\u542F\u6697\u5356\u529F\u80FD" };
        }
        const record = {
          playerId,
          card,
          mode,
          revealed: mode === types_1.SellMode.Open
        };
        player.sellRecords.push(record);
        return { success: true };
      }
      function finishSelling2(state2) {
        state2.phase = types_1.GamePhase.Playing;
        if (state2.roundNumber > 1 && state2.lastPigWinnerId !== null) {
          state2.leadPlayer = state2.lastPigWinnerId;
        }
        state2.currentPlayer = state2.leadPlayer;
        state2.currentTrick = {
          index: 0,
          leadSuit: null,
          plays: [],
          pairPlays: [],
          winnerId: null,
          leadType: "single"
        };
      }
      function isRevealedCardRestricted(card, player, state2) {
        const special = (0, deck_1.getSpecialCard)(card);
        if (!special)
          return false;
        const soldRecord = player.sellRecords.find((sr) => sr.card.id === card.id);
        if (!soldRecord || soldRecord.mode === types_1.SellMode.None)
          return false;
        const trick = state2.currentTrick;
        if (!trick || trick.plays.length > 0)
          return false;
        const suitPlayed = state2.tricks.some((t) => t.leadSuit === card.suit);
        if (suitPlayed)
          return false;
        return true;
      }
      function getValidPlays2(state2, playerId) {
        const player = state2.players[playerId];
        if (player.hand.length === 0)
          return [];
        const trick = state2.currentTrick;
        if (trick && trick.index === 0 && trick.plays.length === 0 && state2.roundNumber === 1) {
          const club2 = player.hand.find((c) => c.suit === types_1.Suit.Clubs && c.rank === types_1.Rank.Two);
          if (club2)
            return [club2];
        }
        if (!trick || trick.plays.length === 0) {
          return player.hand.filter((c) => !isRevealedCardRestricted(c, player, state2));
        }
        const leadSuit = trick.leadSuit;
        if (state2.settings.deckMode === types_1.DeckMode.Double) {
          if (trick.leadType === "pair") {
            const pairs = (0, deck_1.findPairsInHand)(player.hand);
            const sameSuitPairs = pairs.filter(([a, b]) => a.suit === leadSuit);
            if (sameSuitPairs.length > 0) {
              return sameSuitPairs.flat();
            }
            const sameSuit3 = player.hand.filter((c) => c.suit === leadSuit);
            if (sameSuit3.length >= 2)
              return sameSuit3;
            return player.hand.filter((c) => !isRevealedCardRestricted(c, player, state2));
          }
          const sameSuit2 = player.hand.filter((c) => c.suit === leadSuit);
          if (sameSuit2.length > 0) {
            return sameSuit2.filter((c) => !isRevealedCardRestricted(c, player, state2));
          }
          return player.hand.filter((c) => !isRevealedCardRestricted(c, player, state2));
        }
        const sameSuit = player.hand.filter((c) => c.suit === leadSuit);
        if (sameSuit.length > 0) {
          return sameSuit.filter((c) => !isRevealedCardRestricted(c, player, state2));
        }
        return player.hand.filter((c) => !isRevealedCardRestricted(c, player, state2));
      }
      function playCard2(state2, playerId, cardId) {
        if (state2.phase !== types_1.GamePhase.Playing) {
          return { success: false, error: "\u5F53\u524D\u4E0D\u5728\u51FA\u724C\u9636\u6BB5" };
        }
        if (state2.currentPlayer !== playerId) {
          return { success: false, error: "\u672A\u8F6E\u5230\u8BE5\u73A9\u5BB6\u51FA\u724C" };
        }
        const player = state2.players[playerId];
        const valid = getValidPlays2(state2, playerId);
        const card = valid.find((c) => c.id === cardId);
        if (!card) {
          return { success: false, error: "\u975E\u6CD5\u51FA\u724C" };
        }
        player.hand = player.hand.filter((c) => c.id !== cardId);
        const trick = state2.currentTrick;
        if (trick.plays.length === 0) {
          trick.leadSuit = card.suit;
        }
        trick.plays.push({ playerId, card, trickIndex: trick.index });
        if (trick.plays.length < 4) {
          state2.currentPlayer = nextPlayer(playerId, state2.settings.clockwise);
          return { success: true, trickComplete: false };
        }
        const winnerId = determineTrickWinner(trick);
        trick.winnerId = winnerId;
        state2.tricks.push(trick);
        const winner = state2.players[winnerId];
        for (const play of trick.plays) {
          winner.collected.push(play.card);
        }
        (0, scoring_1.calcAllScores)(state2.players, state2.settings);
        if (state2.tricks.length >= (0, deck_1.totalTricks)(state2.settings.deckMode)) {
          return finishRound(state2);
        }
        state2.leadPlayer = winnerId;
        state2.currentPlayer = winnerId;
        state2.currentTrick = {
          index: trick.index + 1,
          leadSuit: null,
          plays: [],
          pairPlays: [],
          winnerId: null,
          leadType: "single"
        };
        return { success: true, trickComplete: true };
      }
      function playCards(state2, playerId, cardIds) {
        if (state2.phase !== types_1.GamePhase.Playing) {
          return { success: false, error: "\u5F53\u524D\u4E0D\u5728\u51FA\u724C\u9636\u6BB5" };
        }
        if (state2.currentPlayer !== playerId) {
          return { success: false, error: "\u672A\u8F6E\u5230\u8BE5\u73A9\u5BB6\u51FA\u724C" };
        }
        if (cardIds.length === 1) {
          return playCard2(state2, playerId, cardIds[0]);
        }
        if (cardIds.length === 2) {
          const player = state2.players[playerId];
          const cardA = player.hand.find((c) => c.id === cardIds[0]);
          const cardB = player.hand.find((c) => c.id === cardIds[1]);
          if (!cardA || !cardB) {
            return { success: false, error: "\u624B\u724C\u4E2D\u6CA1\u6709\u8BE5\u724C" };
          }
          if (!(0, deck_1.isPair)(cardA, cardB)) {
            return { success: false, error: "\u4E24\u5F20\u724C\u4E0D\u6784\u6210\u5BF9\u5B50" };
          }
          const trick = state2.currentTrick;
          if (trick.plays.length !== 0) {
            return { success: false, error: "\u53EA\u80FD\u9886\u51FA\u65F6\u51FA\u5BF9\u5B50" };
          }
          player.hand = player.hand.filter((c) => c.id !== cardIds[0] && c.id !== cardIds[1]);
          trick.leadSuit = cardA.suit;
          trick.leadType = "pair";
          const pairPlay = {
            playerId,
            cards: [cardA, cardB],
            trickIndex: trick.index
          };
          trick.pairPlays.push(pairPlay);
          trick.plays.push({ playerId, card: cardA, trickIndex: trick.index });
          trick.plays.push({ playerId, card: cardB, trickIndex: trick.index });
          if (trick.plays.length < 4) {
            state2.currentPlayer = nextPlayer(playerId, state2.settings.clockwise);
            return { success: true, trickComplete: false };
          }
          const winnerId = determineTrickWinner(trick);
          trick.winnerId = winnerId;
          state2.tricks.push(trick);
          const winner = state2.players[winnerId];
          for (const play of trick.plays) {
            winner.collected.push(play.card);
          }
          (0, scoring_1.calcAllScores)(state2.players, state2.settings);
          if (state2.tricks.length >= (0, deck_1.totalTricks)(state2.settings.deckMode)) {
            return finishRound(state2);
          }
          state2.leadPlayer = winnerId;
          state2.currentPlayer = winnerId;
          state2.currentTrick = {
            index: trick.index + 1,
            leadSuit: null,
            plays: [],
            pairPlays: [],
            winnerId: null,
            leadType: "single"
          };
          return { success: true, trickComplete: true };
        }
        return { success: false, error: "\u4E00\u6B21\u6700\u591A\u51FA\u4E24\u5F20\u724C" };
      }
      function determineTrickWinner(trick) {
        if (trick.plays.length === 0)
          return 0;
        const leadSuit = trick.leadSuit;
        if (trick.leadType === "pair" && trick.pairPlays.length > 0) {
          let winner2 = trick.plays[0];
          for (let i = 1; i < trick.plays.length; i++) {
            if ((0, deck_1.beats)(trick.plays[i].card, winner2.card, leadSuit) > 0) {
              winner2 = trick.plays[i];
            }
          }
          return winner2.playerId;
        }
        let winner = trick.plays[0];
        for (let i = 1; i < trick.plays.length; i++) {
          if ((0, deck_1.beats)(trick.plays[i].card, winner.card, leadSuit) > 0) {
            winner = trick.plays[i];
          }
        }
        return winner.playerId;
      }
      function finishRound(state2) {
        state2.phase = types_1.GamePhase.RoundEnd;
        state2.currentTrick = null;
        (0, scoring_1.calcAllScores)(state2.players, state2.settings);
        state2.alliance = (0, rules_1.detectPigSheepAlliance)(state2.players, state2.settings);
        let firstPigWinner = null;
        for (const trick of state2.tricks) {
          if (trick.winnerId !== null) {
            for (const play of trick.plays) {
              if ((0, deck_1.getSpecialCard)(play.card) === types_1.SpecialCard.Pig) {
                firstPigWinner = trick.winnerId;
                break;
              }
            }
            if (firstPigWinner !== null)
              break;
          }
        }
        state2.lastPigWinnerId = firstPigWinner;
        for (let i = 0; i < state2.players.length; i++) {
          state2.cumulativeScores[i] += state2.players[i].normalizedScore;
          state2.players[i].cumulativeScore = state2.cumulativeScores[i];
        }
        state2.totalGames += 1;
        const result = (0, rules_1.checkWinLoss)(state2.players, state2.settings, state2.cumulativeScores);
        if (result.gameOver) {
          state2.phase = types_1.GamePhase.GameOver;
          state2.winnerIds = result.winners;
          state2.loserIds = result.losers;
          state2.gameOverReason = result.reason;
          state2.finalCumulativeScores = [...state2.cumulativeScores];
          state2.cumulativeScores = [0, 0, 0, 0];
          for (const p of state2.players) {
            p.cumulativeScore = 0;
          }
        }
        return { success: true, trickComplete: true };
      }
      function startNewRound2(state2) {
        const deck = (0, deck_1.shuffleDeck)((0, deck_1.createDeck)(state2.settings.deckMode));
        const hands = (0, deck_1.dealCards)(deck);
        state2.deck = deck;
        state2.phase = types_1.GamePhase.Selling;
        state2.tricks = [];
        state2.currentTrick = null;
        state2.alliance = null;
        state2.roundNumber += 1;
        state2.winnerIds = [];
        state2.loserIds = [];
        state2.gameOverReason = "";
        state2.players.forEach((p, i) => {
          p.hand = hands[i];
          p.collected = [];
          p.sellRecords = [];
          p.rawScore = 0;
          p.normalizedScore = 0;
          p.sellingFinished = false;
        });
        if (state2.roundNumber === 1) {
          state2.leadPlayer = (0, deck_1.findClubTwoOwner)(state2.players);
        } else if (state2.lastPigWinnerId !== null) {
          state2.leadPlayer = state2.lastPigWinnerId;
        } else {
          state2.leadPlayer = 0;
        }
        state2.currentPlayer = state2.leadPlayer;
      }
      function skipAllSelling(state2) {
        finishSelling2(state2);
      }
      function serializeForPlayer(state2, viewerId) {
        return {
          id: state2.id,
          phase: state2.phase,
          settings: state2.settings,
          players: state2.players.map((p) => ({
            id: p.id,
            name: p.name,
            isAI: p.isAI,
            isOnline: p.isOnline,
            handCount: p.hand.length,
            hand: p.id === viewerId ? p.hand : [],
            collected: p.collected,
            sellRecords: p.sellRecords.map((sr) => ({
              ...sr,
              // 暗卖对其他人不可见
              card: sr.revealed || sr.playerId === viewerId ? sr.card : { hidden: true },
              mode: sr.revealed || sr.playerId === viewerId ? sr.mode : types_1.SellMode.None
            })),
            rawScore: p.rawScore,
            normalizedScore: p.normalizedScore,
            cumulativeScore: p.cumulativeScore,
            teamId: p.teamId,
            credits: p.credits,
            avatar: p.avatar,
            characterId: p.characterId,
            sellingFinished: p.sellingFinished
          })),
          currentPlayer: state2.currentPlayer,
          leadPlayer: state2.leadPlayer,
          tricks: state2.tricks,
          currentTrick: state2.currentTrick,
          alliance: state2.alliance,
          roundNumber: state2.roundNumber,
          winnerIds: state2.winnerIds,
          loserIds: state2.loserIds,
          gameOverReason: state2.gameOverReason,
          totalGames: state2.totalGames,
          cumulativeScores: state2.cumulativeScores,
          finalCumulativeScores: state2.finalCumulativeScores,
          lastPigWinnerId: state2.lastPigWinnerId
        };
      }
      function revealAllHiddenSells2(state2) {
        for (const p of state2.players) {
          for (const sr of p.sellRecords) {
            if (sr.mode === types_1.SellMode.Hidden) {
              sr.revealed = true;
            }
          }
        }
      }
    }
  });

  // ../shared/dist/ai.js
  var require_ai = __commonJS({
    "../shared/dist/ai.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.AIDifficulty = void 0;
      exports.aiDecideSell = aiDecideSell;
      exports.aiDecidePlay = aiDecidePlay;
      exports.executeAITurn = executeAITurn2;
      exports.monteCarloEvaluate = monteCarloEvaluate;
      var types_1 = require_types();
      var deck_1 = require_deck();
      var gameEngine_1 = require_gameEngine();
      var AIDifficulty;
      (function(AIDifficulty2) {
        AIDifficulty2["Easy"] = "EASY";
        AIDifficulty2["Normal"] = "NORMAL";
        AIDifficulty2["Hard"] = "HARD";
      })(AIDifficulty || (exports.AIDifficulty = AIDifficulty = {}));
      function aiDecideSell(state2, playerId) {
        const player = state2.players[playerId];
        const sellable = player.hand.filter((c) => (0, deck_1.getSpecialCard)(c) !== null);
        if (sellable.length === 0)
          return null;
        for (const card of sellable) {
          const special = (0, deck_1.getSpecialCard)(card);
          const handStrength = evaluateHandStrength(player.hand);
          switch (special) {
            case types_1.SpecialCard.Pig:
              if (handStrength < 0.4) {
                const mode = state2.settings.allowHiddenSell ? types_1.SellMode.Hidden : types_1.SellMode.Open;
                return { cardId: card.id, mode };
              }
              break;
            case types_1.SpecialCard.Sheep:
              if (handStrength > 0.6) {
                return { cardId: card.id, mode: types_1.SellMode.Open };
              }
              break;
            case types_1.SpecialCard.Transformer:
              if (handStrength > 0.5) {
                return { cardId: card.id, mode: types_1.SellMode.Open };
              }
              break;
            case types_1.SpecialCard.HeartAce:
              if (handStrength > 0.55 && state2.settings.allowHiddenSell) {
                return { cardId: card.id, mode: types_1.SellMode.Open };
              }
              break;
          }
        }
        return null;
      }
      function evaluateHandStrength(hand) {
        if (hand.length === 0)
          return 0;
        let score = 0;
        for (const card of hand) {
          score += card.rank / 14;
          if ((0, deck_1.getSpecialCard)(card) === types_1.SpecialCard.Sheep)
            score += 0.3;
          if ((0, deck_1.getSpecialCard)(card) === types_1.SpecialCard.Pig)
            score -= 0.5;
        }
        return Math.max(0, Math.min(1, score / hand.length));
      }
      function aiDecidePlay(state2, playerId) {
        const valid = (0, gameEngine_1.getValidPlays)(state2, playerId);
        if (valid.length === 0)
          return null;
        if (valid.length === 1)
          return valid[0].id;
        const trick = state2.currentTrick;
        const player = state2.players[playerId];
        if (!trick || trick.plays.length === 0) {
          return chooseLeadCard(valid, player, state2);
        }
        return chooseFollowCard(valid, trick, player, state2);
      }
      function chooseLeadCard(valid, player, state2) {
        const safe = valid.filter((c) => !(0, deck_1.isScoringCard)(c));
        const pool = safe.length > 0 ? safe : valid;
        pool.sort((a, b) => a.rank - b.rank);
        return pool[0].id;
      }
      function chooseFollowCard(valid, trick, player, state2) {
        const leadSuit = trick.leadSuit;
        const sameSuit = valid.filter((c) => c.suit === leadSuit);
        let winning = trick.plays[0].card;
        for (let i = 1; i < trick.plays.length; i++) {
          if (trick.plays[i].card.suit === leadSuit && trick.plays[i].card.rank > winning.rank) {
            winning = trick.plays[i].card;
          }
        }
        const trickHasScoring = trick.plays.some((p) => (0, deck_1.isScoringCard)(p.card));
        const wouldWin = sameSuit.filter((c) => c.rank > winning.rank);
        if (trickHasScoring && wouldWin.length > 0) {
          wouldWin.sort((a, b) => a.rank - b.rank);
          const negativeTrick = trick.plays.some((p) => {
            const s = (0, deck_1.getSpecialCard)(p.card);
            return s === types_1.SpecialCard.Pig || (0, deck_1.getHeartScore)(p.card) < 0;
          });
          if (negativeTrick) {
            const offSuit = valid.filter((c) => c.suit !== leadSuit);
            if (offSuit.length > 0) {
              offSuit.sort((a, b) => {
                const sa = (0, deck_1.isScoringCard)(a) ? 1 : 0;
                const sb = (0, deck_1.isScoringCard)(b) ? 1 : 0;
                return sa - sb || a.rank - b.rank;
              });
              return offSuit[0].id;
            }
            sameSuit.sort((a, b) => b.rank - a.rank);
            return sameSuit[0].id;
          }
          return wouldWin[0].id;
        }
        if (sameSuit.length > 0) {
          sameSuit.sort((a, b) => a.rank - b.rank);
          return sameSuit[0].id;
        }
        valid.sort((a, b) => {
          const sa = (0, deck_1.isScoringCard)(a) ? 0 : 1;
          const sb = (0, deck_1.isScoringCard)(b) ? 0 : 1;
          return sa - sb || a.rank - b.rank;
        });
        return valid[0].id;
      }
      function executeAITurn2(state2) {
        const playerId = state2.currentPlayer;
        const player = state2.players[playerId];
        if (!player.isAI)
          return;
        if (state2.phase === types_1.GamePhase.Selling) {
          const decision = aiDecideSell(state2, playerId);
          if (decision) {
            (0, gameEngine_1.sellCard)(state2, playerId, decision.cardId, decision.mode);
          }
          return;
        }
        if (state2.phase === types_1.GamePhase.Playing) {
          const cardId = aiDecidePlay(state2, playerId);
          if (cardId) {
            (0, gameEngine_1.playCard)(state2, playerId, cardId);
          }
        }
      }
      function monteCarloEvaluate(state2, playerId, cardId, simulations = 50) {
        const valid = (0, gameEngine_1.getValidPlays)(state2, playerId);
        const card = valid.find((c) => c.id === cardId);
        if (!card)
          return -Infinity;
        let totalScore = 0;
        for (let i = 0; i < simulations; i++) {
          if ((0, deck_1.isScoringCard)(card)) {
            const hs = (0, deck_1.getHeartScore)(card);
            totalScore += hs > 0 ? hs : hs * 2;
          } else {
            totalScore += 5;
          }
        }
        return totalScore / simulations;
      }
    }
  });

  // ../shared/dist/characters.js
  var require_characters = __commonJS({
    "../shared/dist/characters.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.PRESET_AVATARS = void 0;
      exports.createPresetAvatar = createPresetAvatar2;
      exports.createUploadedAvatar = createUploadedAvatar2;
      exports.getPresetAvatarInfo = getPresetAvatarInfo2;
      exports.generateCharacterId = generateCharacterId;
      exports.createCharacterProfile = createCharacterProfile2;
      exports.PRESET_AVATARS = [
        // 动物系列 (12种)
        { index: 0, emoji: "\u{1F431}", name: "\u5C0F\u732B", bgGradient: "linear-gradient(135deg, #ff9a9e, #fad0c4)" },
        { index: 1, emoji: "\u{1F436}", name: "\u5C0F\u72D7", bgGradient: "linear-gradient(135deg, #a18cd1, #fbc2eb)" },
        { index: 2, emoji: "\u{1F42D}", name: "\u5C0F\u9F20", bgGradient: "linear-gradient(135deg, #ffeaa7, #f9ca24)" },
        { index: 3, emoji: "\u{1F439}", name: "\u4ED3\u9F20", bgGradient: "linear-gradient(135deg, #f6d365, #fda085)" },
        { index: 4, emoji: "\u{1F430}", name: "\u5154\u5B50", bgGradient: "linear-gradient(135deg, #c2e9fb, #a1c4fd)" },
        { index: 5, emoji: "\u{1F98A}", name: "\u72D0\u72F8", bgGradient: "linear-gradient(135deg, #ff6b6b, #feca57)" },
        { index: 6, emoji: "\u{1F43B}", name: "\u5C0F\u718A", bgGradient: "linear-gradient(135deg, #d4a574, #8b6f47)" },
        { index: 7, emoji: "\u{1F43C}", name: "\u718A\u732B", bgGradient: "linear-gradient(135deg, #e0e0e0, #bdbdbd)" },
        { index: 8, emoji: "\u{1F428}", name: "\u8003\u62C9", bgGradient: "linear-gradient(135deg, #89f7fe, #66a6ff)" },
        { index: 9, emoji: "\u{1F42F}", name: "\u8001\u864E", bgGradient: "linear-gradient(135deg, #ff9a44, #fc6076)" },
        { index: 10, emoji: "\u{1F981}", name: "\u72EE\u5B50", bgGradient: "linear-gradient(135deg, #f6d365, #fd9853)" },
        { index: 11, emoji: "\u{1F42E}", name: "\u5C0F\u725B", bgGradient: "linear-gradient(135deg, #84fab0, #8fd3f4)" },
        // 飞禽与奇幻生物 (8种)
        { index: 12, emoji: "\u{1F989}", name: "\u732B\u5934\u9E70", bgGradient: "linear-gradient(135deg, #4facfe, #00f2fe)" },
        { index: 13, emoji: "\u{1F985}", name: "\u8001\u9E70", bgGradient: "linear-gradient(135deg, #667eea, #764ba2)" },
        { index: 14, emoji: "\u{1F438}", name: "\u9752\u86D9", bgGradient: "linear-gradient(135deg, #43e97b, #38f9d7)" },
        { index: 15, emoji: "\u{1F435}", name: "\u7334\u5B50", bgGradient: "linear-gradient(135deg, #d4a574, #a07050)" },
        { index: 16, emoji: "\u{1F414}", name: "\u5C0F\u9E21", bgGradient: "linear-gradient(135deg, #ffecd2, #fcb69f)" },
        { index: 17, emoji: "\u{1F427}", name: "\u4F01\u9E45", bgGradient: "linear-gradient(135deg, #2c3e50, #4ca1af)" },
        { index: 18, emoji: "\u{1F984}", name: "\u72EC\u89D2\u517D", bgGradient: "linear-gradient(135deg, #f093fb, #f5576c)" },
        { index: 19, emoji: "\u{1F409}", name: "\u795E\u9F99", bgGradient: "linear-gradient(135deg, #4facfe, #00f2fe)" },
        // 人物与职业 (8种)
        { index: 20, emoji: "\u{1F60E}", name: "\u9177\u54E5", bgGradient: "linear-gradient(135deg, #30cfd0, #330867)" },
        { index: 21, emoji: "\u{1F934}", name: "\u738B\u5B50", bgGradient: "linear-gradient(135deg, #ffd700, #ffaa00)" },
        { index: 22, emoji: "\u{1F478}", name: "\u516C\u4E3B", bgGradient: "linear-gradient(135deg, #ff9a9e, #fecfef)" },
        { index: 23, emoji: "\u{1F9D9}", name: "\u6CD5\u5E08", bgGradient: "linear-gradient(135deg, #667eea, #764ba2)" },
        { index: 24, emoji: "\u{1F9DA}", name: "\u7CBE\u7075", bgGradient: "linear-gradient(135deg, #a8edea, #fed6e3)" },
        { index: 25, emoji: "\u{1F9B8}", name: "\u82F1\u96C4", bgGradient: "linear-gradient(135deg, #ff416c, #ff4b2b)" },
        { index: 26, emoji: "\u{1F977}", name: "\u5FCD\u8005", bgGradient: "linear-gradient(135deg, #232526, #414345)" },
        { index: 27, emoji: "\u{1F9D1}\u200D\u{1F3A8}", name: "\u753B\u5BB6", bgGradient: "linear-gradient(135deg, #ee9ca7, #ffdde1)" },
        // 物品与象征 (12种)
        { index: 28, emoji: "\u{1F451}", name: "\u7687\u51A0", bgGradient: "linear-gradient(135deg, #ffd700, #ffaa00)" },
        { index: 29, emoji: "\u{1F3AD}", name: "\u9762\u5177", bgGradient: "linear-gradient(135deg, #e17055, #fdcb6e)" },
        { index: 30, emoji: "\u{1F3AA}", name: "\u9A6C\u620F\u56E2", bgGradient: "linear-gradient(135deg, #ff6b6b, #ee5a24)" },
        { index: 31, emoji: "\u{1F3AF}", name: "\u9776\u5FC3", bgGradient: "linear-gradient(135deg, #e74c3c, #c0392b)" },
        { index: 32, emoji: "\u{1F3B2}", name: "\u9AB0\u5B50", bgGradient: "linear-gradient(135deg, #95a5a6, #7f8c8d)" },
        { index: 33, emoji: "\u{1F3B8}", name: "\u5409\u4ED6", bgGradient: "linear-gradient(135deg, #a29bfe, #6c5ce7)" },
        { index: 34, emoji: "\u{1F3A8}", name: "\u8C03\u8272\u677F", bgGradient: "linear-gradient(135deg, #fd79a8, #e84393)" },
        { index: 35, emoji: "\u{1F680}", name: "\u706B\u7BAD", bgGradient: "linear-gradient(135deg, #00b09b, #96c93d)" },
        { index: 36, emoji: "\u2693", name: "\u8239\u951A", bgGradient: "linear-gradient(135deg, #2980b9, #2c3e50)" },
        { index: 37, emoji: "\u{1F5E1}\uFE0F", name: "\u5B9D\u5251", bgGradient: "linear-gradient(135deg, #bdc3c7, #95a5a6)" },
        { index: 38, emoji: "\u{1F6E1}\uFE0F", name: "\u76FE\u724C", bgGradient: "linear-gradient(135deg, #34495e, #2c3e50)" },
        { index: 39, emoji: "\u{1F48E}", name: "\u94BB\u77F3", bgGradient: "linear-gradient(135deg, #00d2ff, #3a7bd5)" }
      ];
      function createPresetAvatar2(index) {
        return { type: "preset", presetIndex: index, uploadedData: "" };
      }
      function createUploadedAvatar2(dataUrl) {
        return { type: "uploaded", presetIndex: -1, uploadedData: dataUrl };
      }
      function getPresetAvatarInfo2(avatar) {
        if (avatar.type !== "preset")
          return null;
        return exports.PRESET_AVATARS[avatar.presetIndex] || null;
      }
      function generateCharacterId() {
        return `char_${Date.now()}_${Math.floor(Math.random() * 1e4)}`;
      }
      function createCharacterProfile2(name, avatar) {
        return {
          id: generateCharacterId(),
          name,
          avatar,
          wins: 0,
          losses: 0,
          totalGames: 0,
          createdAt: Date.now()
        };
      }
    }
  });

  // ../shared/dist/utils.js
  var require_utils = __commonJS({
    "../shared/dist/utils.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.EventEmitter = void 0;
      exports.generateId = generateId;
      exports.deepClone = deepClone;
      exports.debounce = debounce;
      exports.throttle = throttle;
      exports.randomInt = randomInt;
      exports.shuffleArray = shuffleArray;
      exports.groupBy = groupBy;
      exports.countOccurrences = countOccurrences;
      exports.formatScore = formatScore;
      exports.average = average;
      exports.standardDeviation = standardDeviation;
      exports.toQueryString = toQueryString;
      exports.safeLocalStorageGet = safeLocalStorageGet;
      exports.safeLocalStorageSet = safeLocalStorageSet;
      function generateId() {
        return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
      }
      function deepClone(obj) {
        if (obj === null || typeof obj !== "object")
          return obj;
        if (obj instanceof Date)
          return new Date(obj.getTime());
        if (Array.isArray(obj)) {
          return obj.map((item) => deepClone(item));
        }
        const cloned = {};
        for (const key in obj) {
          if (Object.prototype.hasOwnProperty.call(obj, key)) {
            cloned[key] = deepClone(obj[key]);
          }
        }
        return cloned;
      }
      function debounce(func, wait) {
        let timeout = null;
        return (...args) => {
          if (timeout)
            clearTimeout(timeout);
          timeout = setTimeout(() => func(...args), wait);
        };
      }
      function throttle(func, limit) {
        let inThrottle = false;
        return (...args) => {
          if (!inThrottle) {
            func(...args);
            inThrottle = true;
            setTimeout(() => {
              inThrottle = false;
            }, limit);
          }
        };
      }
      function randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
      }
      function shuffleArray(array) {
        const result = [...array];
        for (let i = result.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [result[i], result[j]] = [result[j], result[i]];
        }
        return result;
      }
      function groupBy(array, key) {
        const result = {};
        for (const item of array) {
          const groupKey = String(item[key]);
          if (!result[groupKey])
            result[groupKey] = [];
          result[groupKey].push(item);
        }
        return result;
      }
      function countOccurrences(array) {
        const map = /* @__PURE__ */ new Map();
        for (const item of array) {
          map.set(item, (map.get(item) || 0) + 1);
        }
        return map;
      }
      function formatScore(score) {
        const sign = score >= 0 ? "+" : "";
        return `${sign}${score}`;
      }
      function average(numbers) {
        if (numbers.length === 0)
          return 0;
        return numbers.reduce((a, b) => a + b, 0) / numbers.length;
      }
      function standardDeviation(numbers) {
        if (numbers.length < 2)
          return 0;
        const avg = average(numbers);
        const variance = numbers.reduce((sum, n) => sum + Math.pow(n - avg, 2), 0) / numbers.length;
        return Math.sqrt(variance);
      }
      function toQueryString(obj) {
        const pairs = [];
        for (const key in obj) {
          if (Object.prototype.hasOwnProperty.call(obj, key)) {
            pairs.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(obj[key]))}`);
          }
        }
        return pairs.join("&");
      }
      function safeLocalStorageGet(key, defaultValue) {
        try {
          const data = localStorage.getItem(key);
          if (data === null)
            return defaultValue;
          return JSON.parse(data);
        } catch {
          return defaultValue;
        }
      }
      function safeLocalStorageSet(key, value) {
        try {
          localStorage.setItem(key, JSON.stringify(value));
          return true;
        } catch {
          return false;
        }
      }
      var EventEmitter = class {
        constructor() {
          this.listeners = /* @__PURE__ */ new Map();
        }
        on(event, callback) {
          if (!this.listeners.has(event)) {
            this.listeners.set(event, []);
          }
          this.listeners.get(event).push(callback);
          return () => this.off(event, callback);
        }
        off(event, callback) {
          const list = this.listeners.get(event);
          if (!list)
            return;
          const idx = list.indexOf(callback);
          if (idx !== -1)
            list.splice(idx, 1);
        }
        emit(event, ...args) {
          const list = this.listeners.get(event);
          if (!list)
            return;
          for (const callback of [...list]) {
            callback(...args);
          }
        }
        once(event, callback) {
          const wrapper = (...args) => {
            this.off(event, wrapper);
            callback(...args);
          };
          this.on(event, wrapper);
        }
      };
      exports.EventEmitter = EventEmitter;
    }
  });

  // ../shared/dist/history.js
  var require_history = __commonJS({
    "../shared/dist/history.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.GameHistory = void 0;
      exports.createRoundRecord = createRoundRecord;
      var types_1 = require_types();
      var deck_1 = require_deck();
      var GameHistory = class {
        constructor(maxRecords = 50) {
          this.records = [];
          this.maxRecords = maxRecords;
        }
        /** 添加一局记录 */
        addRecord(record) {
          this.records.push(record);
          if (this.records.length > this.maxRecords) {
            this.records.shift();
          }
        }
        /** 获取所有记录 */
        getRecords() {
          return [...this.records];
        }
        /** 获取最近N局记录 */
        getRecentRecords(count) {
          return this.records.slice(-count);
        }
        /** 获取指定局号的记录 */
        getRecordByRound(roundNumber) {
          return this.records.find((r) => r.roundNumber === roundNumber);
        }
        /** 获取某玩家的历史战绩 */
        getPlayerStats(playerName) {
          const stats = {
            totalRounds: 0,
            wins: 0,
            losses: 0,
            totalScore: 0,
            avgScore: 0,
            bestScore: -Infinity,
            worstScore: Infinity
          };
          const scores = [];
          for (const record of this.records) {
            const playerIndex = record.playerNames.indexOf(playerName);
            if (playerIndex === -1)
              continue;
            stats.totalRounds++;
            const score = record.finalScores[playerIndex];
            scores.push(score);
            stats.totalScore += score;
            if (record.winnerIds.includes(playerIndex))
              stats.wins++;
            if (record.loserIds.includes(playerIndex))
              stats.losses++;
            if (score > stats.bestScore)
              stats.bestScore = score;
            if (score < stats.worstScore)
              stats.worstScore = score;
          }
          if (scores.length > 0) {
            stats.avgScore = Math.round(stats.totalScore / scores.length * 100) / 100;
          }
          return stats;
        }
        /** 计算某玩家的胜率 */
        getWinRate(playerName) {
          const stats = this.getPlayerStats(playerName);
          if (stats.totalRounds === 0)
            return 0;
          return Math.round(stats.wins / stats.totalRounds * 100);
        }
        /** 获取排行榜 */
        getLeaderboard() {
          const playerMap = /* @__PURE__ */ new Map();
          for (const record of this.records) {
            for (let i = 0; i < record.playerNames.length; i++) {
              const name = record.playerNames[i];
              const score = record.finalScores[i];
              const existing = playerMap.get(name);
              if (existing) {
                existing.totalScore += score;
                existing.rounds++;
              } else {
                playerMap.set(name, { name, totalScore: score, rounds: 1 });
              }
            }
          }
          const entries = [];
          for (const { name, totalScore, rounds } of playerMap.values()) {
            entries.push({
              name,
              totalScore,
              rounds,
              avgScore: Math.round(totalScore / rounds * 100) / 100
            });
          }
          return entries.sort((a, b) => b.totalScore - a.totalScore);
        }
        /** 生成文字回放 */
        generatePlaybackText(record) {
          const lines = [];
          lines.push(`\u7B2C ${record.roundNumber} \u5C40 - ${new Date(record.timestamp).toLocaleString()}`);
          lines.push(`\u6A21\u5F0F: ${record.settings.deckMode === types_1.DeckMode.Double ? "\u53CC\u526F\u724C" : "\u5355\u526F\u724C"}`);
          lines.push(`\u73A9\u5BB6: ${record.playerNames.join(", ")}`);
          lines.push("");
          for (const trick of record.tricks) {
            lines.push(`\u7B2C ${trick.index + 1} \u8F6E:`);
            for (const play of trick.plays) {
              lines.push(`  ${record.playerNames[play.playerId]}: ${play.cardName}`);
            }
            lines.push(`  \u2192 ${record.playerNames[trick.winnerId]} \u6536\u58A9`);
            lines.push("");
          }
          lines.push("\u6700\u7EC8\u5F97\u5206:");
          for (let i = 0; i < record.playerNames.length; i++) {
            const marker = record.winnerIds.includes(i) ? " \u{1F3C6}" : record.loserIds.includes(i) ? " \u{1F622}" : "";
            lines.push(`  ${record.playerNames[i]}: ${record.finalScores[i]}${marker}`);
          }
          return lines.join("\n");
        }
        /** 清空历史 */
        clear() {
          this.records = [];
        }
        /** 导出为JSON */
        toJSON() {
          return JSON.stringify(this.records);
        }
        /** 从JSON导入 */
        fromJSON(json) {
          try {
            this.records = JSON.parse(json);
          } catch {
            this.records = [];
          }
        }
      };
      exports.GameHistory = GameHistory;
      function createRoundRecord(roundNumber, playerNames, settings, tricks, finalScores, winnerIds, loserIds) {
        return {
          roundNumber,
          timestamp: Date.now(),
          playerNames: [...playerNames],
          settings: { ...settings },
          tricks: tricks.map((t) => ({
            index: t.index,
            leadSuit: t.leadSuit,
            leadPlayer: t.plays[0]?.playerId ?? 0,
            plays: t.plays.map((p) => ({
              playerId: p.playerId,
              cardName: (0, deck_1.cardDisplayName)(p.card)
            })),
            winnerId: t.winnerId ?? 0,
            scoreChange: [0, 0, 0, 0]
          })),
          finalScores: [...finalScores],
          winnerIds: [...winnerIds],
          loserIds: [...loserIds]
        };
      }
    }
  });

  // ../shared/dist/index.js
  var require_dist = __commonJS({
    "../shared/dist/index.js"(exports) {
      "use strict";
      var __createBinding = exports && exports.__createBinding || (Object.create ? function(o, m, k, k2) {
        if (k2 === void 0) k2 = k;
        var desc = Object.getOwnPropertyDescriptor(m, k);
        if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
          desc = { enumerable: true, get: function() {
            return m[k];
          } };
        }
        Object.defineProperty(o, k2, desc);
      } : function(o, m, k, k2) {
        if (k2 === void 0) k2 = k;
        o[k2] = m[k];
      });
      var __exportStar = exports && exports.__exportStar || function(m, exports2) {
        for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p)) __createBinding(exports2, m, p);
      };
      Object.defineProperty(exports, "__esModule", { value: true });
      __exportStar(require_types(), exports);
      __exportStar(require_deck(), exports);
      __exportStar(require_scoring(), exports);
      __exportStar(require_rules(), exports);
      __exportStar(require_gameEngine(), exports);
      __exportStar(require_ai(), exports);
      __exportStar(require_characters(), exports);
      __exportStar(require_utils(), exports);
      __exportStar(require_history(), exports);
    }
  });

  // src/main.ts
  var main_exports = {};
  __export(main_exports, {
    init: () => init
  });
  var import_shared = __toESM(require_dist());
  var state = {
    mode: "menu",
    settings: loadSettings(),
    game: null,
    humanPlayerIndex: 0,
    ws: null,
    roomId: null,
    currentCharacter: null,
    registeredCharacters: [],
    selectedAvatarIndex: 0,
    uploadedAvatarData: null,
    sellMenuCardId: null,
    waitingForStart: false
    // 卖牌结束后等待玩家点击"开始出牌"
  };
  var lastStatsUpdateGameCount = -1;
  function loadSettings() {
    try {
      const saved = localStorage.getItem("gongzhu_settings");
      if (saved) return { ...(0, import_shared.createDefaultSettings)(), ...JSON.parse(saved) };
    } catch {
    }
    return (0, import_shared.createDefaultSettings)();
  }
  function saveSettings() {
    localStorage.setItem("gongzhu_settings", JSON.stringify(state.settings));
  }
  function loadCharacters() {
    try {
      const saved = localStorage.getItem("gongzhu_characters");
      if (saved) return JSON.parse(saved);
    } catch {
    }
    return [];
  }
  function saveCharacters() {
    localStorage.setItem("gongzhu_characters", JSON.stringify(state.registeredCharacters));
  }
  function loadCurrentCharacter() {
    try {
      const saved = localStorage.getItem("gongzhu_current_character");
      if (saved) return JSON.parse(saved);
    } catch {
    }
    return null;
  }
  function saveCurrentCharacter() {
    if (state.currentCharacter) {
      localStorage.setItem("gongzhu_current_character", JSON.stringify(state.currentCharacter));
    } else {
      localStorage.removeItem("gongzhu_current_character");
    }
  }
  function getAvatarHTML(avatar, size) {
    if (!avatar) return '<span class="no-avatar-text">?</span>';
    if (avatar.type === "uploaded" && avatar.uploadedData) {
      return `<img src="${avatar.uploadedData}" style="width:${size}px;height:${size}px;border-radius:50%;object-fit:cover">`;
    }
    const info = (0, import_shared.getPresetAvatarInfo)(avatar);
    if (info) {
      return `<span style="font-size:${Math.floor(size * 0.6)}px">${info.emoji}</span>`;
    }
    return '<span class="no-avatar-text">?</span>';
  }
  function getAvatarStyle(avatar) {
    if (!avatar) return "";
    if (avatar.type === "uploaded") return "";
    const info = (0, import_shared.getPresetAvatarInfo)(avatar);
    return info ? info.bgGradient : "";
  }
  function showScreen(id) {
    document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
    document.getElementById(id)?.classList.add("active");
  }
  function init() {
    state.registeredCharacters = loadCharacters();
    state.currentCharacter = loadCurrentCharacter();
    bindMenuEvents();
    bindSettingsEvents();
    bindLobbyEvents();
    bindGameEvents();
    bindCharacterSelectEvents();
    applySettingsToUI();
    applyCharacterToUI();
  }
  function bindMenuEvents() {
    document.getElementById("btn-single").onclick = () => {
      if (!state.currentCharacter) {
        showScreen("screen-character-select");
        return;
      }
      startSinglePlayer();
    };
    document.getElementById("btn-online").onclick = () => {
      if (!state.currentCharacter) {
        showScreen("screen-character-select");
        return;
      }
      showScreen("screen-lobby");
      connectWebSocket();
    };
    document.getElementById("btn-settings").onclick = () => showScreen("screen-settings");
    document.getElementById("btn-select-character").onclick = () => {
      showScreen("screen-character-select");
      renderRegisteredCharacters();
    };
  }
  function applyCharacterToUI() {
    const avatarBox = document.getElementById("current-avatar-box");
    const nameEl = document.getElementById("current-character-name");
    const statsEl = document.getElementById("current-character-stats");
    if (state.currentCharacter) {
      const c = state.currentCharacter;
      avatarBox.innerHTML = getAvatarHTML(c.avatar, 48);
      avatarBox.style.background = getAvatarStyle(c.avatar);
      nameEl.textContent = c.name;
      const winRate = c.totalGames > 0 ? Math.round(c.wins / c.totalGames * 100) : 0;
      statsEl.textContent = `\u80DC${c.wins} \u8D1F${c.losses} \u5171${c.totalGames}\u5C40 (\u80DC\u7387${winRate}%)`;
    } else {
      avatarBox.innerHTML = '<span class="no-avatar-text">\u672A\u9009\u62E9</span>';
      avatarBox.style.background = "";
      nameEl.textContent = "\u70B9\u51FB\u9009\u62E9\u89D2\u8272";
      statsEl.textContent = "";
    }
  }
  function bindCharacterSelectEvents() {
    document.getElementById("btn-char-back").onclick = () => showScreen("screen-menu");
    document.getElementById("btn-register-new").onclick = () => {
      document.getElementById("character-register-area").style.display = "block";
      document.getElementById("btn-register-new").style.display = "none";
      renderAvatarGrid();
      state.selectedAvatarIndex = 0;
      state.uploadedAvatarData = null;
      document.getElementById("char-name-input").value = "";
      document.getElementById("upload-preview-text").textContent = "";
    };
    document.getElementById("btn-cancel-register").onclick = () => {
      document.getElementById("character-register-area").style.display = "none";
      document.getElementById("btn-register-new").style.display = "block";
    };
    document.getElementById("btn-confirm-register").onclick = onConfirmRegister;
    document.getElementById("btn-upload-avatar").onclick = () => {
      document.getElementById("char-avatar-upload").click();
    };
    document.getElementById("char-avatar-upload").onchange = onAvatarUpload;
  }
  function renderAvatarGrid() {
    const grid = document.getElementById("avatar-grid");
    grid.innerHTML = "";
    import_shared.PRESET_AVATARS.forEach((av, i) => {
      const el = document.createElement("div");
      el.className = "avatar-option";
      el.style.background = av.bgGradient;
      el.innerHTML = `<span style="font-size:28px">${av.emoji}</span><span class="avatar-option-name">${av.name}</span>`;
      el.onclick = () => {
        grid.querySelectorAll(".avatar-option").forEach((o) => o.classList.remove("selected"));
        el.classList.add("selected");
        state.selectedAvatarIndex = i;
        state.uploadedAvatarData = null;
        document.getElementById("upload-preview-text").textContent = "";
      };
      if (i === state.selectedAvatarIndex && !state.uploadedAvatarData) el.classList.add("selected");
      grid.appendChild(el);
    });
  }
  function renderRegisteredCharacters() {
    const list = document.getElementById("registered-chars-list");
    if (state.registeredCharacters.length === 0) {
      list.innerHTML = '<p class="empty-hint">\u6682\u65E0\u5DF2\u6CE8\u518C\u89D2\u8272\uFF0C\u8BF7\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u6CE8\u518C\u65B0\u89D2\u8272</p>';
      return;
    }
    list.innerHTML = "";
    for (const c of state.registeredCharacters) {
      const winRate = c.totalGames > 0 ? Math.round(c.wins / c.totalGames * 100) : 0;
      const isCurrent = state.currentCharacter?.id === c.id;
      const el = document.createElement("div");
      el.className = `registered-char-card${isCurrent ? " active" : ""}`;
      el.innerHTML = `
      <div class="registered-char-avatar" style="background:${getAvatarStyle(c.avatar)}">
        ${getAvatarHTML(c.avatar, 40)}
      </div>
      <div class="registered-char-info">
        <span class="registered-char-name">${c.name}${isCurrent ? " \u2713" : ""}</span>
        <span class="registered-char-stats">\u80DC${c.wins} \u8D1F${c.losses} \u5171${c.totalGames}\u5C40</span>
      </div>
      ${!isCurrent ? `<button class="btn btn-small btn-primary registered-char-select">\u9009\u62E9</button>` : ""}
    `;
      if (!isCurrent) {
        el.querySelector(".registered-char-select").addEventListener("click", (e) => {
          e.stopPropagation();
          selectCharacter(c);
        });
      }
      el.addEventListener("click", () => {
        if (!isCurrent) selectCharacter(c);
      });
      list.appendChild(el);
    }
  }
  function selectCharacter(c) {
    state.currentCharacter = c;
    saveCurrentCharacter();
    applyCharacterToUI();
    showScreen("screen-menu");
  }
  function onAvatarUpload(e) {
    const input = e.target;
    if (!input.files || !input.files[0]) return;
    const file = input.files[0];
    if (file.size > 512 * 1024) {
      alert("\u56FE\u7247\u5927\u5C0F\u4E0D\u80FD\u8D85\u8FC7512KB");
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      state.uploadedAvatarData = ev.target?.result;
      document.getElementById("upload-preview-text").textContent = "\u5DF2\u9009\u62E9\u81EA\u5B9A\u4E49\u56FE\u7247 \u2713";
      document.querySelectorAll(".avatar-option").forEach((o) => o.classList.remove("selected"));
    };
    reader.readAsDataURL(file);
  }
  function onConfirmRegister() {
    const name = document.getElementById("char-name-input").value.trim();
    if (!name) {
      alert("\u8BF7\u8F93\u5165\u89D2\u8272\u540D\u79F0");
      return;
    }
    let avatar;
    if (state.uploadedAvatarData) {
      avatar = (0, import_shared.createUploadedAvatar)(state.uploadedAvatarData);
    } else {
      avatar = (0, import_shared.createPresetAvatar)(state.selectedAvatarIndex);
    }
    const profile = (0, import_shared.createCharacterProfile)(name, avatar);
    state.registeredCharacters.push(profile);
    saveCharacters();
    state.currentCharacter = profile;
    saveCurrentCharacter();
    applyCharacterToUI();
    document.getElementById("character-register-area").style.display = "none";
    document.getElementById("btn-register-new").style.display = "block";
    renderRegisteredCharacters();
    showScreen("screen-menu");
  }
  function bindSettingsEvents() {
    document.getElementById("btn-settings-save").onclick = () => {
      state.settings.deckMode = document.getElementById("setting-deck").value;
      state.settings.allowHiddenSell = document.getElementById("setting-hidden-sell").checked;
      state.settings.clockwise = document.getElementById("setting-clockwise").checked;
      state.settings.funPunishment = document.getElementById("setting-fun-punishment").checked;
      state.settings.punishmentSeverity = document.getElementById("setting-severity").value;
      saveSettings();
      showScreen("screen-menu");
    };
  }
  function applySettingsToUI() {
    document.getElementById("setting-deck").value = state.settings.deckMode;
    document.getElementById("setting-hidden-sell").checked = state.settings.allowHiddenSell;
    document.getElementById("setting-clockwise").checked = state.settings.clockwise;
    document.getElementById("setting-fun-punishment").checked = state.settings.funPunishment;
    document.getElementById("setting-severity").value = state.settings.punishmentSeverity;
  }
  function startSinglePlayer() {
    state.mode = "single";
    state.humanPlayerIndex = 0;
    const charName = state.currentCharacter?.name || "\u6211";
    const aiNames = ["AI-\u4E1C", "AI-\u5317", "AI-\u897F"];
    const aiAvatars = [
      (0, import_shared.createPresetAvatar)(9 + Math.floor(Math.random() * 4)),
      // 老虎/狮子/小牛/猫头鹰
      (0, import_shared.createPresetAvatar)(5 + Math.floor(Math.random() * 4)),
      // 狐狸/小熊/熊猫/考拉
      (0, import_shared.createPresetAvatar)(20 + Math.floor(Math.random() * 4))
      // 酷哥/王子/公主/法师
    ];
    state.game = (0, import_shared.initGame)(
      [charName, ...aiNames],
      [false, true, true, true],
      state.settings
    );
    state.game.players[0].avatar = state.currentCharacter?.avatar || null;
    state.game.players[0].characterId = state.currentCharacter?.id || null;
    for (let i = 0; i < 3; i++) {
      state.game.players[i + 1].avatar = aiAvatars[i];
    }
    showScreen("screen-game");
    renderGame();
  }
  function bindLobbyEvents() {
    document.getElementById("btn-lobby-back").onclick = () => showScreen("screen-menu");
    document.getElementById("btn-quick-match").onclick = () => sendWS({ type: "quickMatch" });
    document.getElementById("btn-create-room").onclick = () => sendWS({ type: "createRoom", name: "\u62F1\u732A\u623F\u95F4", settings: state.settings });
    document.getElementById("btn-join-room").onclick = () => {
      const roomId = document.getElementById("room-id-input").value.trim();
      if (roomId) sendWS({ type: "joinRoom", roomId });
    };
    document.getElementById("btn-ready").onclick = () => sendWS({ type: "setReady", ready: true });
    document.getElementById("btn-room-back").onclick = () => {
      state.roomId = null;
      showScreen("screen-lobby");
    };
  }
  function connectWebSocket() {
    if (state.ws?.readyState === WebSocket.OPEN) return;
    const isDeployed = location.pathname.startsWith("/puke");
    const url = isDeployed ? `${location.protocol === "https:" ? "wss" : "ws"}://${location.host}/puke-ws` : `ws://${location.hostname || "localhost"}:8765`;
    state.ws = new WebSocket(url);
    state.ws.onopen = () => {
      updateConnectionStatus("\u5DF2\u8FDE\u63A5");
      const charName = state.currentCharacter?.name || "\u73A9\u5BB6";
      sendWS({ type: "setName", name: charName, credits: 1e3 });
      sendWS({ type: "listRooms" });
    };
    state.ws.onclose = () => updateConnectionStatus("\u8FDE\u63A5\u65AD\u5F00");
    state.ws.onerror = () => updateConnectionStatus("\u8FDE\u63A5\u5931\u8D25");
    state.ws.onmessage = (ev) => handleWSMessage(JSON.parse(ev.data));
  }
  function sendWS(msg) {
    if (state.ws?.readyState === WebSocket.OPEN) state.ws.send(JSON.stringify(msg));
  }
  function updateConnectionStatus(text) {
    const el = document.getElementById("connection-status");
    if (el) el.textContent = text;
  }
  function handleWSMessage(msg) {
    switch (msg.type) {
      case "roomJoined":
        state.roomId = msg.room.id;
        state.humanPlayerIndex = msg.playerIndex;
        showScreen("screen-room");
        renderRoom(msg.room);
        break;
      case "roomUpdate":
        renderRoom(msg.room);
        break;
      case "roomList":
        renderRoomList(msg.rooms);
        break;
      case "gameState":
        state.game = msg.state;
        state.mode = "online";
        showScreen("screen-game");
        renderGame();
        break;
      case "error":
        alert(msg.message);
        break;
    }
  }
  function renderRoom(room) {
    document.getElementById("room-name").textContent = room.name;
    document.getElementById("room-id-display").textContent = `\u623F\u95F4\u53F7: ${room.id}`;
    document.getElementById("room-players").innerHTML = room.players.map(
      (p) => `<div class="room-player-card ${p.ready ? "ready" : ""} ${p.id === room.hostId ? "host" : ""}">
      ${p.name} ${p.ready ? "\u2713 \u5DF2\u51C6\u5907" : "\u7B49\u5F85\u4E2D..."}
    </div>`
    ).join("");
  }
  function renderRoomList(rooms) {
    const list = document.getElementById("room-list");
    if (rooms.length === 0) {
      list.innerHTML = '<p style="opacity:0.6">\u6682\u65E0\u623F\u95F4</p>';
      return;
    }
    list.innerHTML = rooms.map(
      (r) => `<div class="room-item" data-id="${r.id}"><span>${r.name}</span><span>${r.players.length}/4</span></div>`
    ).join("");
    list.querySelectorAll(".room-item").forEach((el) => {
      el.addEventListener("click", () => sendWS({ type: "joinRoom", roomId: el.dataset.id }));
    });
  }
  function bindGameEvents() {
    document.getElementById("btn-finish-sell").onclick = onFinishSelling;
    document.getElementById("btn-start-play").onclick = onStartPlay;
    document.getElementById("btn-play-again").onclick = () => {
      document.getElementById("game-over-modal").style.display = "none";
      if (state.mode === "single" && state.game) {
        (0, import_shared.startNewRound)(state.game);
        renderGame();
      } else if (state.mode === "online") {
        sendWS({ type: "setReady", ready: true });
      }
    };
    document.getElementById("btn-back-menu").onclick = () => {
      document.getElementById("game-over-modal").style.display = "none";
      showScreen("screen-menu");
    };
    document.getElementById("btn-game-menu").onclick = () => showScreen("screen-menu");
    document.getElementById("btn-toggle-stats").onclick = () => {
      const panel = document.getElementById("player-stats-panel");
      panel.style.display = panel.style.display === "none" ? "block" : "none";
      if (panel.style.display === "block") renderPlayerStats();
    };
    document.getElementById("btn-close-stats").onclick = () => {
      document.getElementById("player-stats-panel").style.display = "none";
    };
    document.getElementById("btn-sell-cancel").onclick = () => {
      hideSellConfirm();
    };
    document.getElementById("btn-sell-open").onclick = () => onSellConfirm(import_shared.SellMode.Open);
    document.getElementById("btn-sell-hidden").onclick = () => onSellConfirm(import_shared.SellMode.Hidden);
  }
  function onFinishSelling() {
    if (state.mode === "online") {
      sendWS({ type: "finishSelling" });
      return;
    }
    if (!state.game) return;
    state.game.players[state.humanPlayerIndex].sellingFinished = true;
    if (state.mode === "single") {
      for (const p of state.game.players) {
        if (p.isAI && !p.sellingFinished) {
          const savedCurrentPlayer = state.game.currentPlayer;
          state.game.currentPlayer = p.id;
          (0, import_shared.executeAITurn)(state.game);
          state.game.currentPlayer = savedCurrentPlayer;
          p.sellingFinished = true;
        }
      }
      (0, import_shared.finishSelling)(state.game);
      state.waitingForStart = true;
      renderGame();
      return;
    }
    (0, import_shared.finishSelling)(state.game);
    processLocalAI();
    renderGame();
  }
  function onStartPlay() {
    if (!state.game) return;
    state.waitingForStart = false;
    const startBtn = document.getElementById("btn-start-play");
    startBtn.style.display = "none";
    const leadPlayer = state.game.players[state.game.currentPlayer];
    if (leadPlayer.isAI) {
      const aiTrickComplete = processLocalAI();
      renderGame();
      if (aiTrickComplete && state.game && state.game.tricks.length > 0) {
        renderLastTrick(state.game.tricks[state.game.tricks.length - 1]);
      }
    } else {
      renderGame();
    }
  }
  function showSellConfirm(cardId) {
    state.sellMenuCardId = cardId;
    const modal = document.getElementById("sell-confirm-modal");
    const card = state.game?.players[state.humanPlayerIndex].hand.find((c) => c.id === cardId);
    if (!card) return;
    const special = (0, import_shared.getSpecialCard)(card);
    const emoji = special === import_shared.SpecialCard.Pig ? "\u{1F437}" : special === import_shared.SpecialCard.Sheep ? "\u{1F411}" : special === import_shared.SpecialCard.Transformer ? "\u26A1" : "\u{1F0B1}";
    const label = special === import_shared.SpecialCard.Pig ? "\u732A\uFF08\u9ED1\u6843Q\uFF09" : special === import_shared.SpecialCard.Sheep ? "\u7F8A\uFF08\u65B9\u5757J\uFF09" : special === import_shared.SpecialCard.Transformer ? "\u53D8\u538B\u5668\uFF08\u6885\u82B110\uFF09" : "\u7EA2\u6843A";
    document.getElementById("sell-confirm-title").textContent = `\u662F\u5426\u5356 ${label}\uFF1F`;
    document.getElementById("sell-confirm-card-display").textContent = emoji;
    document.getElementById("sell-confirm-desc").textContent = "\u660E\u5356\uFF1A\u724C\u4EAE\u51FA\uFF0C\u5F97\u5206\u52A0\u500D\uFF08\u7EA2\u6843A\u660E\u5356\u5219\u6240\u6709\u7EA2\u6843\u5206\u7FFB\u500D\uFF09\n\u6697\u5356\uFF1A\u4E0D\u4EAE\u724C\uFF0C\u5F97\u5206\u52A0\u500D\uFF08\u9700\u5F00\u542F\u6697\u5356\u529F\u80FD\uFF09";
    document.getElementById("btn-sell-hidden").style.display = state.settings.allowHiddenSell ? "inline-block" : "none";
    modal.style.display = "flex";
  }
  function hideSellConfirm() {
    document.getElementById("sell-confirm-modal").style.display = "none";
    state.sellMenuCardId = null;
  }
  function onSellConfirm(mode) {
    hideSellConfirm();
    if (!state.sellMenuCardId) return;
    if (state.mode === "online") {
      sendWS({ type: "sell", cardId: state.sellMenuCardId, mode });
      return;
    }
    if (!state.game) return;
    (0, import_shared.sellCard)(state.game, state.humanPlayerIndex, state.sellMenuCardId, mode);
    state.sellMenuCardId = null;
    renderGame();
  }
  function onPlayCard(cardId) {
    if (state.mode === "online") {
      sendWS({ type: "play", cardId });
      return;
    }
    if (!state.game) return;
    const tricksBefore = state.game.tricks.length;
    const result = (0, import_shared.playCard)(state.game, state.humanPlayerIndex, cardId);
    if (result.success) {
      const humanTrickComplete = state.game.tricks.length > tricksBefore;
      const aiTrickComplete = processLocalAI();
      renderGame();
      if ((humanTrickComplete || aiTrickComplete) && state.game) {
        renderLastTrick(state.game.tricks[state.game.tricks.length - 1]);
      }
    }
  }
  function processLocalAI() {
    if (!state.game) return false;
    let trickCompleted = false;
    let safety = 300;
    while (safety-- > 0) {
      if (state.game.phase === import_shared.GamePhase.Selling) {
        for (const p of state.game.players) {
          if (p.isAI) {
            const savedCurrentPlayer = state.game.currentPlayer;
            state.game.currentPlayer = p.id;
            (0, import_shared.executeAITurn)(state.game);
            state.game.currentPlayer = savedCurrentPlayer;
          }
        }
        (0, import_shared.finishSelling)(state.game);
        state.waitingForStart = true;
        renderGame();
        break;
      }
      const player = state.game.players[state.game.currentPlayer];
      if (!player.isAI) break;
      const tricksBefore = state.game.tricks.length;
      (0, import_shared.executeAITurn)(state.game);
      if (state.game.tricks.length > tricksBefore) trickCompleted = true;
      if (state.game.phase === import_shared.GamePhase.GameOver) break;
      if (state.game.phase !== import_shared.GamePhase.Playing) break;
    }
    return trickCompleted;
  }
  function renderGame() {
    if (!state.game) return;
    const g = state.game;
    const phaseLabels = {
      [import_shared.GamePhase.Selling]: "\u5356\u724C\u9636\u6BB5",
      [import_shared.GamePhase.Playing]: "\u51FA\u724C\u9636\u6BB5",
      [import_shared.GamePhase.RoundEnd]: "\u672C\u5C40\u7ED3\u675F",
      [import_shared.GamePhase.GameOver]: "\u6E38\u620F\u7ED3\u675F"
    };
    document.getElementById("game-phase-label").textContent = phaseLabels[g.phase] || "";
    document.getElementById("game-mode-label").textContent = g.settings.deckMode === import_shared.DeckMode.Double ? "\u62F1\u53CC\u732A" : "\u5355\u526F\u724C";
    document.getElementById("game-count-label").textContent = `\u7D2F\u8BA1 ${g.totalGames} \u5C40`;
    for (let i = 0; i < 4; i++) {
      const seat = (i - state.humanPlayerIndex + 4) % 4;
      const displaySeat = seat === 0 ? 0 : seat === 1 ? 1 : seat === 2 ? 2 : 3;
      const p = g.players[i];
      document.getElementById(`name-${displaySeat}`).textContent = p.name + (p.isAI ? " \u{1F916}" : "");
      const roundScore = p.normalizedScore >= 0 ? "+" : "";
      const cumScore = p.cumulativeScore >= 0 ? "+" : "";
      document.getElementById(`round-score-${displaySeat}`).textContent = `\u5C40:${roundScore}${Math.round(p.normalizedScore)}`;
      document.getElementById(`cum-score-${displaySeat}`).textContent = `\u7D2F:${cumScore}${Math.round(p.cumulativeScore)}`;
      const avatarEl = document.getElementById(`avatar-${displaySeat}`);
      avatarEl.innerHTML = getAvatarHTML(p.avatar, 40);
      avatarEl.style.background = getAvatarStyle(p.avatar);
    }
    renderAllianceBanner();
    renderHand(0, g.players[state.humanPlayerIndex].hand, true);
    for (let i = 0; i < 4; i++) {
      if (i === state.humanPlayerIndex) continue;
      const seat = (i - state.humanPlayerIndex + 4) % 4;
      const displaySeat = seat === 1 ? 1 : seat === 2 ? 2 : 3;
      const handEl = document.getElementById(`hand-${displaySeat}`);
      handEl.innerHTML = Array.from({ length: g.players[i].hand.length }, () => '<div class="card-back"></div>').join("");
    }
    renderTrickArea();
    renderSellPhaseUI();
    renderSellInfoArea();
    renderPlayHistory();
    const finishSellBtn = document.getElementById("btn-finish-sell");
    const startPlayBtn = document.getElementById("btn-start-play");
    if (g.phase === import_shared.GamePhase.Selling) {
      const humanPlayer = g.players[state.humanPlayerIndex];
      if (humanPlayer.sellingFinished) {
        finishSellBtn.style.display = "none";
      } else {
        finishSellBtn.style.display = "block";
      }
      startPlayBtn.style.display = "none";
    } else if (g.phase === import_shared.GamePhase.Playing && state.waitingForStart) {
      finishSellBtn.style.display = "none";
      startPlayBtn.style.display = "block";
      const leadPlayer = g.players[g.currentPlayer];
      startPlayBtn.textContent = `\u5F00\u59CB\u51FA\u724C\uFF08${leadPlayer.name} \u5148\u51FA\uFF09`;
    } else {
      finishSellBtn.style.display = "none";
      startPlayBtn.style.display = "none";
    }
    document.querySelectorAll(".player-seat").forEach((el) => el.classList.remove("current-turn"));
    if (g.phase === import_shared.GamePhase.Playing) {
      const seat = (g.currentPlayer - state.humanPlayerIndex + 4) % 4;
      const seatClass = ["bottom", "left", "top", "right"][seat];
      document.querySelector(`.seat-${seatClass}`)?.classList.add("current-turn");
    }
    if (g.phase === import_shared.GamePhase.RoundEnd || g.phase === import_shared.GamePhase.GameOver) showGameEnd();
  }
  function renderAllianceBanner() {
    const banner = document.getElementById("alliance-banner");
    if (!state.game?.alliance?.active) {
      banner.style.display = "none";
      return;
    }
    const alliance = state.game.alliance;
    const teamANames = alliance.teamA.map((id) => state.game.players[id].name).join("\u3001");
    const teamBNames = alliance.teamB.map((id) => state.game.players[id].name).join("\u3001");
    banner.innerHTML = `
    <div>\u{1F437} \u732A\u7F8A\u4E00\u5BB6\u5DF2\u89E6\u53D1\uFF01</div>
    <div class="alliance-detail">
      A\u65B9\uFF08\u6697\u5356\u732A/\u7F8A\uFF09\uFF1A${teamANames}\u3000|\u3000B\u65B9\uFF1A${teamBNames}<br>
      \u89C4\u5219\uFF1A\u5F53\u732A\u548C\u7F8A\u5206\u522B\u88AB\u4E0D\u540C\u73A9\u5BB6\u6697\u5356\u65F6\u89E6\u53D1\uFF0C\u53CC\u65B9\u4EE5\u65B9\u603B\u5206\u5BF9\u51B3\uFF0CA\u65B9\u9700\u8FBE\u5230\u80DC\u5229\u9608\u503C\u6216\u4F7FB\u65B9\u8FBE\u5230\u5931\u8D25\u9608\u503C\u65B9\u53EF\u5B9A\u80DC\u8D1F\u3002
    </div>
  `;
    banner.style.display = "block";
  }
  function renderHand(seat, hand, interactive) {
    const container = document.getElementById(`hand-${seat}`);
    container.innerHTML = "";
    const validIds = state.game && interactive && state.game.phase === import_shared.GamePhase.Playing && state.game.currentPlayer === state.humanPlayerIndex ? new Set((0, import_shared.getValidPlays)(state.game, state.humanPlayerIndex).map((c) => c.id)) : null;
    for (const card of hand) {
      const el = createCardElement(card);
      if (interactive) {
        if (state.game?.phase === import_shared.GamePhase.Selling && (0, import_shared.isSellable)(card)) {
          const alreadySold = state.game.players[state.humanPlayerIndex].sellRecords.some((sr) => sr.card.id === card.id);
          if (alreadySold) {
            el.classList.add("already-sold");
          } else {
            el.classList.add("sellable-highlight");
            el.addEventListener("click", (e) => {
              e.stopPropagation();
              showSellConfirm(card.id);
            });
          }
        }
        if (validIds) {
          if (validIds.has(card.id)) {
            el.classList.add("playable");
            el.onclick = () => onPlayCard(card.id);
          } else el.classList.add("disabled");
        }
      }
      container.appendChild(el);
    }
  }
  function createCardElement(card) {
    const el = document.createElement("div");
    el.className = "card";
    const special = (0, import_shared.getSpecialCard)(card);
    const isRed = card.suit === "H" || card.suit === "D";
    if (special === import_shared.SpecialCard.Pig) {
      el.classList.add("special-pig");
      el.innerHTML = '<div class="card-icon">\u{1F437}</div><div class="card-label">\u732A</div>';
    } else if (special === import_shared.SpecialCard.Sheep) {
      el.classList.add("special-sheep");
      el.innerHTML = '<div class="card-icon">\u{1F411}</div><div class="card-label">\u7F8A</div>';
    } else if (special === import_shared.SpecialCard.Transformer) {
      el.classList.add("special-trans");
      el.innerHTML = '<div class="card-icon">\u26A1</div><div class="card-label">\u53D8\u538B\u5668</div>';
    } else {
      el.classList.add(isRed ? "red" : "black");
      el.textContent = (0, import_shared.cardDisplayName)(card);
    }
    return el;
  }
  function renderTrickArea() {
    const area = document.getElementById("trick-area");
    area.innerHTML = "";
    const lastTrickEl = document.getElementById("last-trick-result");
    if (!state.game?.currentTrick) return;
    if (state.game.currentTrick.plays.length > 0) {
      lastTrickEl.style.display = "none";
    }
    for (const play of state.game.currentTrick.plays) {
      const el = createCardElement(play.card);
      el.title = state.game.players[play.playerId].name;
      area.appendChild(el);
    }
  }
  function renderSellPhaseUI() {
    if (!state.game || state.game.phase !== import_shared.GamePhase.Selling) return;
    const actionsDiv = document.getElementById("sell-phase-actions");
    const finishBtn = document.getElementById("btn-finish-sell");
    if (state.game.players[state.humanPlayerIndex].sellingFinished) {
      actionsDiv.style.display = "none";
      finishBtn.style.display = "none";
      return;
    }
    const player = state.game.players[state.humanPlayerIndex];
    const sellable = player.hand.filter((c) => (0, import_shared.isSellable)(c) && !player.sellRecords.some((sr) => sr.card.id === c.id));
    if (sellable.length === 0) {
      actionsDiv.innerHTML = '<p class="sell-hint">\u65E0\u53EF\u5356\u724C</p>';
      actionsDiv.style.display = "block";
      finishBtn.style.display = "block";
      return;
    }
    let html = '<div class="sell-cards-row">';
    for (const card of sellable) {
      const special = (0, import_shared.getSpecialCard)(card);
      const emoji = special === import_shared.SpecialCard.Pig ? "\u{1F437}" : special === import_shared.SpecialCard.Sheep ? "\u{1F411}" : special === import_shared.SpecialCard.Transformer ? "\u26A1" : "\u{1F0A1}";
      const name = special === import_shared.SpecialCard.Pig ? "\u732A" : special === import_shared.SpecialCard.Sheep ? "\u7F8A" : special === import_shared.SpecialCard.Transformer ? "\u53D8\u538B\u5668" : "\u7EA2\u6843A";
      html += `<div class="sell-card-option" data-card-id="${card.id}">`;
      html += `<span class="sell-card-icon">${emoji}</span>`;
      html += `<span class="sell-card-name">${name}</span>`;
      html += "</div>";
    }
    html += "</div>";
    actionsDiv.innerHTML = html;
    actionsDiv.style.display = "block";
    finishBtn.style.display = "block";
    actionsDiv.querySelectorAll(".sell-card-option").forEach((el) => {
      el.addEventListener("click", () => {
        const cardId = el.dataset.cardId;
        showSellConfirm(cardId);
      });
    });
  }
  function renderSellInfoArea() {
    const statusEl = document.getElementById("sell-status");
    statusEl.innerHTML = "";
    if (!state.game) return;
    if (state.game.phase !== import_shared.GamePhase.Selling && state.game.phase !== import_shared.GamePhase.Playing) return;
    for (const p of state.game.players) {
      const openSells = p.sellRecords.filter((sr) => sr.mode === import_shared.SellMode.Open);
      const hiddenSells = p.sellRecords.filter((sr) => sr.mode === import_shared.SellMode.Hidden);
      if (openSells.length === 0 && hiddenSells.length === 0) continue;
      const info = document.createElement("div");
      info.className = "sell-player-info";
      let html = `<span class="sell-player-name">${p.name}\uFF1A</span>`;
      for (const sr of openSells) {
        const special = (0, import_shared.getSpecialCard)(sr.card);
        const emoji = special === import_shared.SpecialCard.Pig ? "\u{1F437}" : special === import_shared.SpecialCard.Sheep ? "\u{1F411}" : special === import_shared.SpecialCard.Transformer ? "\u26A1" : "\u{1F0B1}";
        const label = special === import_shared.SpecialCard.Pig ? "\u732A" : special === import_shared.SpecialCard.Sheep ? "\u7F8A" : special === import_shared.SpecialCard.Transformer ? "\u53D8\u538B\u5668" : "\u7EA2\u6843A";
        html += `<span class="sold-card-tag open-sell" title="${p.name} \u660E\u5356${label}">${emoji}${label}</span>`;
      }
      if (hiddenSells.length > 0) {
        html += `<span class="sold-card-tag hidden-sell" title="${p.name} \u6697\u5356${hiddenSells.length}\u5F20">\u6697\u5356\xD7${hiddenSells.length}</span>`;
      }
      info.innerHTML = html;
      statusEl.appendChild(info);
    }
  }
  function renderPlayHistory() {
    const panel = document.getElementById("play-history-panel");
    const content = document.getElementById("play-history-content");
    const trickNumEl = document.getElementById("play-history-trick-num");
    if (!state.game) {
      panel.style.display = "none";
      return;
    }
    const g = state.game;
    if (g.phase !== import_shared.GamePhase.Playing && g.phase !== import_shared.GamePhase.RoundEnd && g.phase !== import_shared.GamePhase.GameOver) {
      panel.style.display = "none";
      return;
    }
    panel.style.display = "block";
    const completedTricks = g.tricks;
    const currentTrick = g.currentTrick;
    const totalRounds = completedTricks.length + (currentTrick && currentTrick.plays.length > 0 ? 1 : 0);
    trickNumEl.textContent = `\u5171 ${totalRounds} \u8F6E`;
    if (completedTricks.length === 0 && (!currentTrick || currentTrick.plays.length === 0)) {
      content.innerHTML = '<div class="play-history-empty">\u6682\u65E0\u51FA\u724C\u8BB0\u5F55</div>';
      return;
    }
    let html = "";
    const recentTricks = completedTricks.slice(-5);
    const startIndex = completedTricks.length - recentTricks.length;
    for (let i = 0; i < recentTricks.length; i++) {
      const trick = recentTricks[i];
      const trickNum = startIndex + i + 1;
      const isLatest = i === recentTricks.length - 1 && (!currentTrick || currentTrick.plays.length === 0);
      html += `<div class="play-history-round${isLatest ? " current-round" : ""}">`;
      html += '<div class="play-history-round-label">';
      html += `<span>\u7B2C ${trickNum} \u8F6E</span>`;
      if (trick.winnerId !== null) {
        const winner = g.players[trick.winnerId];
        html += `<span class="play-history-round-winner">${winner.name} \u6536\u58A9</span>`;
      }
      html += "</div>";
      html += '<div class="play-history-plays">';
      for (const play of trick.plays) {
        const isWinner = play.playerId === trick.winnerId;
        const playerName = g.players[play.playerId].name;
        html += `<div class="play-history-play-item${isWinner ? " winner-item" : ""}">`;
        html += `<span class="play-history-play-name">${playerName}</span>`;
        html += createMiniCardHTML(play.card);
        html += "</div>";
      }
      html += "</div>";
      html += "</div>";
    }
    if (currentTrick && currentTrick.plays.length > 0) {
      const currentNum = completedTricks.length + 1;
      html += '<div class="play-history-round current-round">';
      html += '<div class="play-history-round-label">';
      html += `<span>\u7B2C ${currentNum} \u8F6E\uFF08\u8FDB\u884C\u4E2D\uFF09</span>`;
      html += "</div>";
      html += '<div class="play-history-plays">';
      for (const play of currentTrick.plays) {
        const playerName = g.players[play.playerId].name;
        html += '<div class="play-history-play-item">';
        html += `<span class="play-history-play-name">${playerName}</span>`;
        html += createMiniCardHTML(play.card);
        html += "</div>";
      }
      html += "</div>";
      html += "</div>";
    }
    content.innerHTML = html;
  }
  function createMiniCardHTML(card) {
    const special = (0, import_shared.getSpecialCard)(card);
    const isRed = card.suit === "H" || card.suit === "D";
    if (special === import_shared.SpecialCard.Pig) {
      return '<span class="play-history-mini-card special-pig">\u{1F437}</span>';
    } else if (special === import_shared.SpecialCard.Sheep) {
      return '<span class="play-history-mini-card special-sheep">\u{1F411}</span>';
    } else if (special === import_shared.SpecialCard.Transformer) {
      return '<span class="play-history-mini-card special-trans">\u26A1</span>';
    } else {
      const cls = isRed ? "red" : "";
      return `<span class="play-history-mini-card ${cls}">${(0, import_shared.cardDisplayName)(card)}</span>`;
    }
  }
  function renderLastTrick(trick) {
    const el = document.getElementById("last-trick-result");
    if (!state.game || trick.winnerId === null) {
      el.style.display = "none";
      return;
    }
    const winner = state.game.players[trick.winnerId];
    let html = '<div class="trick-cards">';
    for (const play of trick.plays) {
      const cardEl = createCardElement(play.card);
      if (play.playerId === trick.winnerId) {
        cardEl.classList.add("winner-card");
      }
      html += cardEl.outerHTML;
    }
    html += "</div>";
    html += `<div class="trick-winner">${winner.name} \u6536\u58A9</div>`;
    html += '<div class="trick-scores">';
    for (const p of state.game.players) {
      const sign = p.normalizedScore >= 0 ? "+" : "";
      html += `<span class="trick-score-item">${p.name}: ${sign}${Math.round(p.normalizedScore)}</span>`;
    }
    html += "</div>";
    el.innerHTML = html;
    el.style.display = "flex";
  }
  function showGameEnd() {
    if (!state.game) return;
    const g = state.game;
    const modal = document.getElementById("game-over-modal");
    const titleEl = document.getElementById("game-over-title");
    const reasonEl = document.getElementById("game-over-reason");
    const scoresEl = document.getElementById("final-scores");
    const punishmentEl = document.getElementById("punishment-area");
    const playAgainBtn = document.getElementById("btn-play-again");
    const isGameOver = g.phase === import_shared.GamePhase.GameOver;
    if (isGameOver) {
      titleEl.textContent = g.winnerIds.length > 0 ? "\u606D\u559C\u83B7\u80DC\uFF01" : "\u6E38\u620F\u7ED3\u675F";
    } else {
      titleEl.textContent = "\u672C\u5C40\u7ED3\u675F";
    }
    reasonEl.textContent = g.gameOverReason || (isGameOver ? "" : '\u672C\u5C40\u5F97\u5206\u5982\u4E0B\uFF0C\u70B9\u51FB"\u91CD\u65B0\u5F00\u5C40"\u7EE7\u7EED');
    let scoresHtml = "";
    if (g.alliance?.active) {
      const teamAScore = g.alliance.teamA.reduce((s, id) => s + g.players[id].normalizedScore, 0);
      const teamBScore = g.alliance.teamB.reduce((s, id) => s + g.players[id].normalizedScore, 0);
      const teamANames = g.alliance.teamA.map((id) => g.players[id].name).join("\u3001");
      const teamBNames = g.alliance.teamB.map((id) => g.players[id].name).join("\u3001");
      scoresHtml += `<div class="score-row score-team">A\u65B9(${teamANames}): ${teamAScore >= 0 ? "+" : ""}${Math.round(teamAScore)}</div>`;
      scoresHtml += `<div class="score-row score-team">B\u65B9(${teamBNames}): ${teamBScore >= 0 ? "+" : ""}${Math.round(teamBScore)}</div>`;
      scoresHtml += '<div class="score-row score-divider"></div>';
      scoresHtml += '<div class="score-row" style="font-size:12px;opacity:0.7">\u732A\u7F8A\u4E00\u5BB6\uFF1A\u732A\u548C\u7F8A\u5206\u522B\u88AB\u4E0D\u540C\u73A9\u5BB6\u6697\u5356\u65F6\u89E6\u53D1\uFF0C\u53CC\u65B9\u4EE5\u65B9\u603B\u5206\u5BF9\u51B3</div>';
      scoresHtml += '<div class="score-row score-divider"></div>';
    }
    for (const p of g.players) {
      const roundSign = p.normalizedScore >= 0 ? "+" : "";
      const cumSign = p.cumulativeScore >= 0 ? "+" : "";
      let marker = "";
      if (isGameOver) {
        if (g.winnerIds.includes(p.id)) marker = " \u{1F3C6}";
        else if (g.loserIds.includes(p.id)) marker = " \u{1F622}";
      }
      scoresHtml += `<div class="score-row">${p.name}${marker}<span>\u672C\u5C40: ${roundSign}${Math.round(p.normalizedScore)} | \u7D2F\u8BA1: ${cumSign}${Math.round(p.cumulativeScore)}</span></div>`;
    }
    scoresHtml += `<div class="score-row score-game-count">\u7D2F\u8BA1\u62F1\u732A\u6B21\u6570: ${g.totalGames} \u5C40</div>`;
    scoresEl.innerHTML = scoresHtml;
    punishmentEl.innerHTML = "";
    const human = g.players[state.humanPlayerIndex];
    const humanView = (0, import_shared.describePlayerScore)(human, g.players, g.settings);
    const humanRound = human.normalizedScore;
    let viewHtml = '<div class="player-view-score">';
    viewHtml += `<div class="player-view-title">\u4ECE\u4F60\u7684\u89D2\u5EA6\u770B\u672C\u5C40</div>`;
    viewHtml += `<div class="score-penalty">\u4F60\u6536\u5230\u7684\u60E9\u7F5A\uFF1A\u732A ${humanView.pigLabel}\uFF0C\u7EA2\u6843 ${humanView.heartsLabel}</div>`;
    viewHtml += `<div class="score-reward">\u4F60\u6536\u5230\u7684\u5956\u52B1\uFF1A\u7F8A ${humanView.sheepLabel}\uFF0C\u53D8\u538B\u5668 ${humanView.transformerLabel}</div>`;
    viewHtml += `<div class="${humanRound >= 0 ? "score-reward" : "score-penalty"}">\u4F60\u7684\u672C\u5C40\u7ED3\u7B97\uFF1A${humanRound >= 0 ? "\u5956\u52B1 +" : "\u60E9\u7F5A "}${Math.round(humanRound)}</div>`;
    viewHtml += "</div>";
    punishmentEl.innerHTML = viewHtml;
    if (isGameOver && g.settings.funPunishment && g.loserIds.length > 0) {
      const loser = g.players[g.loserIds[0]];
      const youLost = loser.id === state.humanPlayerIndex;
      const punishments = [
        { emoji: "\u{1F4CB}", text: youLost ? "\u4F60\u88AB\u8D34\u7EB8\u6761\uFF01" : `${loser.name} \u88AB\u8D34\u7EB8\u6761\uFF01` },
        { emoji: "\u{1F446}", text: youLost ? "\u4F60\u88AB\u522E\u9F3B\u5B50\uFF01" : `${loser.name} \u88AB\u522E\u9F3B\u5B50\uFF01` },
        { emoji: "\u{1F4AA}", text: youLost ? "\u4F60\u505A\u4FEF\u5367\u6491\uFF01" : `${loser.name} \u505A\u4FEF\u5367\u6491\uFF01` },
        { emoji: "\u270B", text: youLost ? "\u4F60\u88AB\u6253\u624B\u5FC3\uFF01" : `${loser.name} \u88AB\u6253\u624B\u5FC3\uFF01` }
      ];
      const pun = punishments[Math.floor(Math.random() * punishments.length)];
      const rewardText = g.winnerIds.includes(state.humanPlayerIndex) ? "\u4F60\u83B7\u80DC\uFF0C\u8FD9\u662F\u4F60\u7684\u5956\u52B1\u3002" : "";
      punishmentEl.innerHTML += `<div class="punishment-effect">${pun.emoji}</div><p style="text-align:center">${rewardText}${pun.text}</p>`;
    }
    playAgainBtn.textContent = isGameOver ? "\u91CD\u65B0\u5F00\u59CB\uFF08\u79EF\u5206\u6E05\u96F6\uFF09" : "\u91CD\u65B0\u5F00\u5C40";
    if (state.mode === "single" && g.totalGames !== lastStatsUpdateGameCount) {
      (0, import_shared.revealAllHiddenSells)(g);
      renderSellInfoArea();
    }
    if (g.totalGames !== lastStatsUpdateGameCount) {
      lastStatsUpdateGameCount = g.totalGames;
      if (state.currentCharacter) {
        state.currentCharacter.totalGames++;
        if (isGameOver) {
          if (g.loserIds.includes(state.humanPlayerIndex)) {
            state.currentCharacter.losses++;
          } else {
            state.currentCharacter.wins++;
          }
        } else {
          if (g.players[state.humanPlayerIndex].normalizedScore < 0) {
            state.currentCharacter.losses++;
          } else {
            state.currentCharacter.wins++;
          }
        }
        saveCharacters();
        applyCharacterToUI();
      }
    }
    modal.style.display = "flex";
  }
  function renderPlayerStats() {
    const container = document.getElementById("player-stats-content");
    if (!state.game) return;
    const g = state.game;
    let html = "";
    const ordered = [g.players[state.humanPlayerIndex], ...g.players.filter((p) => p.id !== state.humanPlayerIndex)];
    for (const p of ordered) {
      const roundSign = p.normalizedScore >= 0 ? "+" : "";
      const cumSign = p.cumulativeScore >= 0 ? "+" : "";
      const view = (0, import_shared.describePlayerScore)(p, g.players, g.settings);
      const who = p.id === state.humanPlayerIndex ? "\u4F60" : p.name;
      html += '<div class="stats-player">';
      html += `<div class="stats-player-name">${who}<span class="stats-player-score">\u672C\u5C40:${roundSign}${Math.round(p.normalizedScore)} \u7D2F\u8BA1:${cumSign}${Math.round(p.cumulativeScore)}</span></div>`;
      html += `<div class="stats-view"><span class="score-penalty">\u60E9\u7F5A ${view.penalty}</span><span class="score-reward">\u5956\u52B1 +${view.reward}</span></div>`;
      html += '<div class="stats-categories">';
      const pigs = p.collected.filter((c) => (0, import_shared.getSpecialCard)(c) === import_shared.SpecialCard.Pig);
      const sheeps = p.collected.filter((c) => (0, import_shared.getSpecialCard)(c) === import_shared.SpecialCard.Sheep);
      const transformers = p.collected.filter((c) => (0, import_shared.getSpecialCard)(c) === import_shared.SpecialCard.Transformer);
      const hearts = p.collected.filter((c) => c.suit === "H");
      const categories = [
        { label: "\u732A \u{1F437} " + view.pigLabel, cards: pigs },
        { label: "\u7F8A \u{1F411} " + view.sheepLabel, cards: sheeps },
        { label: "\u53D8\u538B\u5668 \u26A1 " + view.transformerLabel, cards: transformers },
        { label: "\u7EA2\u6843 \u2665 " + view.heartsLabel, cards: hearts }
      ];
      for (const cat of categories) {
        html += '<div class="stats-category">';
        html += `<div class="stats-category-label">${cat.label} (${cat.cards.length})</div>`;
        html += '<div class="stats-category-cards">';
        for (const card of cat.cards) {
          const line = view.lines.find((item) => item.card.id === card.id);
          const mark = line && line.value !== 0 ? ` ${line.value > 0 ? "+" : ""}${line.value}` : "";
          html += `<span class="stats-mini-card" title="${(0, import_shared.cardDisplayName)(card)}${mark}">${(0, import_shared.cardDisplayName)(card)}</span>`;
        }
        html += "</div></div>";
      }
      html += "</div>";
      if (p.sellRecords.length > 0) {
        html += '<div style="margin-top:6px;font-size:12px;opacity:0.7">\u5356\u724C: ';
        const sellParts = [];
        for (const sr of p.sellRecords) {
          if (sr.mode === import_shared.SellMode.None) continue;
          const special = (0, import_shared.getSpecialCard)(sr.card);
          const name = special === import_shared.SpecialCard.Pig ? "\u732A" : special === import_shared.SpecialCard.Sheep ? "\u7F8A" : special === import_shared.SpecialCard.Transformer ? "\u53D8\u538B\u5668" : "\u7EA2\u6843A";
          const mode = sr.mode === import_shared.SellMode.Open ? "\u660E\u5356" : "\u6697\u5356";
          sellParts.push(`${name}${mode}`);
        }
        html += sellParts.join("\u3001") + "</div>";
      }
      html += "</div>";
    }
    container.innerHTML = html;
  }
  return __toCommonJS(main_exports);
})();
