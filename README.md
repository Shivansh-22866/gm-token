# 🏗 Scaffold-ETH 2

<h4 align="center">
  <a href="https://docs.scaffoldeth.io">Documentation</a> |
  <a href="https://scaffoldeth.io">Website</a>
</h4>

# 🌅 gm Token: Building the Daily Ritual Economy

## The Concept

**gm Token** transforms the beloved crypto-native greeting "gm" (good morning) into a gamified on-chain experience. Every day, users prove they're early by calling our smart contract to say "gm" and earn daily rewards. It's simple, fun, and addictive—combining the best of DeFi incentives with community culture.

## Why This Is Fun 🎮

- **Daily Ritual**: Creates a reason to engage with web3 every single day
- **Community Vibes**: Taps into the authentic "gm" culture that crypto Twitter loves
- **Competitive Edge**: Leaderboards turn morning greetings into a friendly competition
- **Zero Barrier**: Anyone can participate—no complex strategies or large capital needed
- **Streak Anxiety**: Miss a day? Your consistency rank drops. The FOMO is real!
- **Meme-Worthy**: Perfect for social sharing and organic growth

## The Expansion Roadmap 🚀

### Phase 1: Dynamic NFT Proof-of-gm Badges (Q1)
- **AI-Generated Daily NFTs**: Each "gm" mints a unique AI-generated sunrise NFT
- **Personal Branding**: Upload your logo/PFP—it appears in your daily NFT sky
- **Evolving Metadata**: NFTs update based on your streak (bronze → silver → gold → legendary)
- **Rarity System**: Early morning callers (pre-6am) get rare "diamond hands sunrise" editions

### Phase 2: Social Integration (Q2)
- **Auto-Tweet Feature**: One-click share your daily gm NFT to X (Twitter)
  - Pre-filled with: "gm ☀️ Day [X] on-chain | [NFT image] | Streak: [Y] days 🔥"
  - Automatically includes your wallet address and leaderboard rank
- **Viral Mechanics**: Tag 3 friends who haven't said gm yet = bonus tokens
- **X Thread Integration**: Creates a personal thread documenting your entire gm journey
- **Engagement Rewards**: Most RT'd/liked gm posts earn bonus weekly airdrops

### Phase 3: The gm Ecosystem (Q3-Q4)
- **Streak Multipliers**: 7-day streak = 2x rewards, 30-day = 5x, 365-day = 10x
- **Time Zone Bonuses**: First to say gm in your timezone gets extra tokens
- **Collaborative Art**: Community votes on daily AI art themes (cyberpunk sunrise, retro wave morning, etc.)
- **gm DAO**: Token holders govern new features and reward distributions
- **Cross-Chain Expansion**: Say gm on Optimism, Base, Arbitrum—collect them all
- **Brand Partnerships**: Companies sponsor "gm Mondays" with bonus rewards
- **IRL Integration**: QR codes at coffee shops let you say gm and claim real-world discounts

### Phase 4: The gm Protocol (2026)
- **API for Developers**: Other dApps integrate "gm" as proof-of-daily-activity
- **gm Marketplace**: Trade rare morning NFTs, buy/sell streak accounts (controversial but interesting)
- **Governance Power**: Long-term gm-ers get weighted voting rights
- **Scholarship Programs**: Sponsor new users' gas fees to help them start their gm journey
- **Physical Collectibles**: Top 100 yearly gm-ers get custom hardware wallets with their stats engraved

## The Magic Formula ✨

**Simple Mechanic + Daily Habit + Social Proof + Collectible Art = Viral Web3 Product**

gm Token isn't just a token—it's a lifestyle. It's proof you were early (every single day). It's a conversation starter. It's your on-chain morning coffee ritual.

## Monetization & Sustainability 💰

- Small protocol fee on secondary NFT sales (2.5%)
- Premium features (custom NFT backgrounds, historical data analytics)
- Brand sponsorships for special event days
- Developer royalties from ecosystem projects using gm API

## The Vision 🌍

Imagine a world where millions of people start their day by saying "gm" on-chain, sharing beautiful AI-generated art, and building an unstoppable daily habit that ties them to web3. That's not just a token—that's a movement.

**gm Token: The morning routine that pays you back.**

---

*Built with ❤️ using Scaffold-ETH 2, Next.js, and way too much coffee ☕*

**Ready to be a daily gm-er? Launch in 3 minutes. Say gm forever.**

🧪 An open-source, up-to-date toolkit for building decentralized applications (dapps) on the Ethereum blockchain. It's designed to make it easier for developers to create and deploy smart contracts and build user interfaces that interact with those contracts.

⚙️ Built using NextJS, RainbowKit, Foundry/Hardhat, Wagmi, Viem, and Typescript.

- ✅ **Contract Hot Reload**: Your frontend auto-adapts to your smart contract as you edit it.
- 🪝 **[Custom hooks](https://docs.scaffoldeth.io/hooks/)**: Collection of React hooks wrapper around [wagmi](https://wagmi.sh/) to simplify interactions with smart contracts with typescript autocompletion.
- 🧱 [**Components**](https://docs.scaffoldeth.io/components/): Collection of common web3 components to quickly build your frontend.
- 🔥 **Burner Wallet & Local Faucet**: Quickly test your application with a burner wallet and local faucet.
- 🔐 **Integration with Wallet Providers**: Connect to different wallet providers and interact with the Ethereum network.

![Debug Contracts tab](https://github.com/scaffold-eth/scaffold-eth-2/assets/55535804/b237af0c-5027-4849-a5c1-2e31495cccb1)

## Requirements

Before you begin, you need to install the following tools:

- [Node (>= v20.18.3)](https://nodejs.org/en/download/)
- Yarn ([v1](https://classic.yarnpkg.com/en/docs/install/) or [v2+](https://yarnpkg.com/getting-started/install))
- [Git](https://git-scm.com/downloads)

## Quickstart

To get started with Scaffold-ETH 2, follow the steps below:

1. Install the latest version of Scaffold-ETH 2

```
npx create-eth@latest
```

This command will install all the necessary packages and dependencies, so it might take a while.

> [!NOTE]
> You can also initialize your project with one of our extensions to add specific features or starter-kits. Learn more in our [extensions documentation](https://docs.scaffoldeth.io/extensions/).

2. Run a local network in the first terminal:

```
yarn chain
```

This command starts a local Ethereum network that runs on your local machine and can be used for testing and development. Learn how to [customize your network configuration](https://docs.scaffoldeth.io/quick-start/environment#1-initialize-a-local-blockchain).

3. On a second terminal, deploy the test contract:

```
yarn deploy
```

This command deploys a test smart contract to the local network. You can find more information about how to customize your contract and deployment script in our [documentation](https://docs.scaffoldeth.io/quick-start/environment#2-deploy-your-smart-contract).

4. On a third terminal, start your NextJS app:

```
yarn start
```

Visit your app on: `http://localhost:3000`. You can interact with your smart contract using the `Debug Contracts` page. You can tweak the app config in `packages/nextjs/scaffold.config.ts`.

**What's next**:

Visit the [What's next section of our docs](https://docs.scaffoldeth.io/quick-start/environment#whats-next) to learn how to:

- Edit your smart contracts
- Edit your deployment scripts
- Customize your frontend
- Edit the app config
- Writing and running tests
- [Setting up external services and API keys](https://docs.scaffoldeth.io/deploying/deploy-smart-contracts#configuration-of-third-party-services-for-production-grade-apps)

## Documentation

Visit our [docs](https://docs.scaffoldeth.io) to learn all the technical details and guides of Scaffold-ETH 2.

To know more about its features, check out our [website](https://scaffoldeth.io).

## Contributing to Scaffold-ETH 2

We welcome contributions to Scaffold-ETH 2!

Please see [CONTRIBUTING.MD](https://github.com/scaffold-eth/scaffold-eth-2/blob/main/CONTRIBUTING.md) for more information and guidelines for contributing to Scaffold-ETH 2.
