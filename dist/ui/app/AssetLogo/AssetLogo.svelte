<script module lang="ts">
  const CHAIN_REGEX = /^((a|o|p|arb|bnb|sol)-)/
  const STATIC_ASSET_LOGO = {"chain-key-usdt":"tether","sol-tether":"tether","chain-key-usdc":"usd-coin","sol-usd-coin":"usd-coin","binance-coin":"bnb","toncoin":"gram","hedera-hashgraph":"hedera","crypto-com-coin":"cronos","staked-ethena":"ethena","sol-pump-fun":"pump-fun","gatechain-token":"gatetoken","p-matic-network":"polygon-ecosystem-token","injective-protocol":"injective","blockstack":"stacks","file-coin":"filecoin","sol-raydium":"raydium","sol-first-digital-usd":"first-digital-usd","arb-curve":"curve-dao-token","curve":"curve-dao-token","luna":"terra-luna","sol-monad":"monad","sol-soon":"soon","o-optimism":"optimism-ethereum","sol-zebec-network":"zebec-network","floki-inu-v2":"floki-inu","sol-meteora":"meteora","eigenlayer":"eigencloud","sol-theuselesscoin":"theuselesscoin","zencash":"horizen","gala-v2":"gala","sol-backpack-exchange":"backpack-exchange","sol-yzy":"yzy","bnb-cross-protocol":"cross","sol-collector-crypt":"collector-crypt","sol-doublezero":"doublezero","sol-solana-mobile-seeker":"solana-mobile-seeker","o-synthetix-network-token":"synthetix","arb-sushi":"sushiswap","bnb-sushi":"bsc-sushi","sushi":"sushiswap","sol-stonk-fun":"stonk-fun","sol-ore-new":"ore-new","rif-token":"rsk-infrastructure-framework","uquid_coin":"uquid-coin","bnb-attestation-service":"bnb-attestation-service","funfair":"funtoken","sol-huma-finance":"huma-finance","sol-loaded-lions":"loaded-lions","story-protocol":"data-network","sol-anonymous-cat":"anonymous-cat","hive":"hive-blockchain","bounce":"bounce-token","small-love-potion":"smooth-love-potion","dia-data":"dia","zcoin":"firo","smart-bitcoin":"rsk-smart-bitcoin","xion":"verona","sol-the-black-bull":"the-black-bull","sol-graphite-protocol":"graphite-protocol","sol-humidifi":"humidifi","omisego":"omg","sol-avici":"avici","melon":"enzyme","sol-dowge":"dowge","scroll-v2":"scroll","aavegotchi-ghst-token":"aavegotchi","quantixai":"quantix-finance","argentinefootballassociationfantoken":"argentine-football-association-fan-token","sun-contract":"suncontract","sol-mori-coin":"mori-coin","monolith":"tokencard","sol-unstable-coin-sol":"unstable-coin-sol","sol-verse-world":"verse-world","sol-mobyscreener":"mobyscreener","terra-virtua-kolekt":"vanar","ton-crystal":"everscale","neutrino-dollar":"neutrino-usd","sol-agenda-47":"agenda-47","sol-hosico":"hosico","sol-the-white-whale":"the-white-whale","sol-war":"war","sol-nietzschean-penguin":"nietzschean-penguin","sol-make-aliens-great-again":"make-aliens-great-again","sol-labubu-xyz":"labubu-xyz","sol-uranus-coin":"uranus-coin","sol-nobody-sausage":"nobody-sausage","sol-estatex":"estatex","sol-zeta":"zeta","epns":"push","bitcoin-standard-hashrate-token":"btc-standard-hashrate-token","sol-moonpig":"moonpig","ethos":"voyager-token","sol-agi-alpha-agent":"agi-alpha-agent","sol-kokok-the-roach":"kokok-the-roach","perl-eco":"perlin","shroom-finance":"niftyx-protocol","sol-lolonsol":"lolonsol","chronotech":"chrono-tech","forceprotocol":"the-force-protocol","sol-cudis":"cudis","sol-launch-coin-on-believe":"launch-coin-on-believe","sol-startupcoin":"startupcoin","sol-hyperpigmentation":"hyperpigmentation","p-ixt-token":"ix-token","sol-yeti":"yeti","sol-2131kobushide":"2131kobushide","sol-dinosol":"dinosol","p-klima-dao":"klimadao","sol-umbra":"umbra","sol-ani-grok-companion":"ani-grok-companion","sol-bullish-degen":"bullish-degen","reddcoin":"redd","mantra-dao":"mantra","stasis-euro":"stasis-eurs","yobit":"yobit-token","bnb-swipe":"sxp","swipe":"sxp"} as Record<string, undefined | string> // NOTE: Appending list during build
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
