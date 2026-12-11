<script module lang="ts">
  const CHAIN_REGEX = /^((a|o|p|arb|bnb|sol)-)/
  const STATIC_ASSET_LOGO = {"chain-key-usdt":"tether","sol-tether":"tether","chain-key-usdc":"usd-coin","sol-usd-coin":"usd-coin","binance-coin":"bnb","toncoin":"gram","hedera-hashgraph":"hedera","crypto-com-coin":"cronos","staked-ethena":"ethena","sol-pump-fun":"pump-fun","p-matic-network":"polygon-ecosystem-token","gatechain-token":"gatetoken","injective-protocol":"injective","blockstack":"stacks","file-coin":"filecoin","sol-raydium":"raydium","sol-first-digital-usd":"first-digital-usd","luna":"terra-luna","arb-curve":"curve-dao-token","curve":"curve-dao-token","sol-monad":"monad","sol-soon":"soon","o-optimism":"optimism-ethereum","floki-inu-v2":"floki-inu","sol-zebec-network":"zebec-network","sol-meteora":"meteora","sol-yzy":"yzy","sol-theuselesscoin":"theuselesscoin","eigenlayer":"eigencloud","gala-v2":"gala","zencash":"horizen","sol-backpack-exchange":"backpack-exchange","bnb-cross-protocol":"cross","sol-collector-crypt":"collector-crypt","sol-doublezero":"doublezero","sol-solana-mobile-seeker":"solana-mobile-seeker","o-synthetix-network-token":"synthetix","sol-stonk-fun":"stonk-fun","sol-ore-new":"ore-new","rif-token":"rsk-infrastructure-framework","arb-sushi":"sushiswap","bnb-sushi":"bsc-sushi","sushi":"sushiswap","bnb-attestation-service":"bnb-attestation-service","uquid_coin":"uquid-coin","funfair":"funtoken","sol-loaded-lions":"loaded-lions","sol-huma-finance":"huma-finance","story-protocol":"data-network","hive":"hive-blockchain","sol-anonymous-cat":"anonymous-cat","bounce":"bounce-token","dia-data":"dia","small-love-potion":"smooth-love-potion","smart-bitcoin":"rsk-smart-bitcoin","zcoin":"firo","xion":"verona","sol-the-black-bull":"the-black-bull","sol-graphite-protocol":"graphite-protocol","sol-humidifi":"humidifi","omisego":"omg","scroll-v2":"scroll","melon":"enzyme","sol-dowge":"dowge","sol-avici":"avici","aavegotchi-ghst-token":"aavegotchi","sun-contract":"suncontract","quantixai":"quantix-finance","argentinefootballassociationfantoken":"argentine-football-association-fan-token","sol-mori-coin":"mori-coin","monolith":"tokencard","sol-unstable-coin-sol":"unstable-coin-sol","sol-verse-world":"verse-world","terra-virtua-kolekt":"vanar","sol-mobyscreener":"mobyscreener","forceprotocol":"the-force-protocol","ton-crystal":"everscale","sol-agenda-47":"agenda-47","sol-nietzschean-penguin":"nietzschean-penguin","sol-the-white-whale":"the-white-whale","neutrino-dollar":"neutrino-usd","sol-hosico":"hosico","sol-war":"war","sol-make-aliens-great-again":"make-aliens-great-again","sol-uranus-coin":"uranus-coin","sol-labubu-xyz":"labubu-xyz","sol-nobody-sausage":"nobody-sausage","sol-zeta":"zeta","sol-estatex":"estatex","bitcoin-standard-hashrate-token":"btc-standard-hashrate-token","sol-moonpig":"moonpig","epns":"push","ethos":"voyager-token","sol-kokok-the-roach":"kokok-the-roach","sol-agi-alpha-agent":"agi-alpha-agent","perl-eco":"perlin","sol-lolonsol":"lolonsol","shroom-finance":"niftyx-protocol","chronotech":"chrono-tech","sol-launch-coin-on-believe":"launch-coin-on-believe","sol-startupcoin":"startupcoin","sol-cudis":"cudis","p-ixt-token":"ix-token","sol-hyperpigmentation":"hyperpigmentation","sol-yeti":"yeti","sol-2131kobushide":"2131kobushide","sol-dinosol":"dinosol","p-klima-dao":"klimadao","sol-ani-grok-companion":"ani-grok-companion","sol-bullish-degen":"bullish-degen","stasis-euro":"stasis-eurs","sol-umbra":"umbra","reddcoin":"redd","mantra-dao":"mantra","bnb-swipe":"sxp","swipe":"sxp","yobit":"yobit-token"} as Record<string, undefined | string> // NOTE: Appending list during build
</script>

<script lang="ts">
  import Picture from '../Picture/index.js'
  import Svg from '../../core/Svg/index.js'

  let {
    slug,
    placeholderSize = 12,
    ...rest
  }: { class?: string; slug: string; placeholderSize?: number } = $props()

  let logo = $derived(STATIC_ASSET_LOGO[slug] || slug.replace(CHAIN_REGEX, ''))
</script>

{#key logo}
  <Picture
    alt="logo"
    {...rest}
    src="https://production-sanbase-images.s3.amazonaws.com/uploads/logo64_{logo}.png"
  >
    <Svg id="asset-small" w={placeholderSize}></Svg>
  </Picture>
{/key}
