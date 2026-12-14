<script module lang="ts">
  const CHAIN_REGEX = /^((a|o|p|arb|bnb|sol)-)/
  const STATIC_ASSET_LOGO = {"chain-key-usdt":"tether","sol-tether":"tether","chain-key-usdc":"usd-coin","sol-usd-coin":"usd-coin","binance-coin":"bnb","toncoin":"gram","hedera-hashgraph":"hedera","crypto-com-coin":"cronos","staked-ethena":"ethena","sol-pump-fun":"pump-fun","p-matic-network":"polygon-ecosystem-token","gatechain-token":"gatetoken","injective-protocol":"injective","blockstack":"stacks","file-coin":"filecoin","sol-raydium":"raydium","sol-first-digital-usd":"first-digital-usd","luna":"terra-luna","arb-curve":"curve-dao-token","curve":"curve-dao-token","sol-monad":"monad","sol-soon":"soon","o-optimism":"optimism-ethereum","floki-inu-v2":"floki-inu","sol-zebec-network":"zebec-network","sol-meteora":"meteora","sol-theuselesscoin":"theuselesscoin","eigenlayer":"eigencloud","zencash":"horizen","gala-v2":"gala","sol-backpack-exchange":"backpack-exchange","sol-yzy":"yzy","bnb-cross-protocol":"cross","sol-collector-crypt":"collector-crypt","sol-doublezero":"doublezero","sol-stonk-fun":"stonk-fun","sol-solana-mobile-seeker":"solana-mobile-seeker","o-synthetix-network-token":"synthetix","sol-ore-new":"ore-new","rif-token":"rsk-infrastructure-framework","arb-sushi":"sushiswap","bnb-sushi":"bsc-sushi","sushi":"sushiswap","uquid_coin":"uquid-coin","bnb-attestation-service":"bnb-attestation-service","funfair":"funtoken","story-protocol":"data-network","sol-loaded-lions":"loaded-lions","sol-huma-finance":"huma-finance","hive":"hive-blockchain","sol-anonymous-cat":"anonymous-cat","bounce":"bounce-token","small-love-potion":"smooth-love-potion","dia-data":"dia","smart-bitcoin":"rsk-smart-bitcoin","xion":"verona","zcoin":"firo","sol-the-black-bull":"the-black-bull","sol-graphite-protocol":"graphite-protocol","sol-humidifi":"humidifi","omisego":"omg","melon":"enzyme","scroll-v2":"scroll","sol-dowge":"dowge","sol-avici":"avici","aavegotchi-ghst-token":"aavegotchi","sun-contract":"suncontract","quantixai":"quantix-finance","sol-nietzschean-penguin":"nietzschean-penguin","argentinefootballassociationfantoken":"argentine-football-association-fan-token","sol-mori-coin":"mori-coin","monolith":"tokencard","sol-unstable-coin-sol":"unstable-coin-sol","sol-verse-world":"verse-world","terra-virtua-kolekt":"vanar","sol-mobyscreener":"mobyscreener","forceprotocol":"the-force-protocol","ton-crystal":"everscale","sol-the-white-whale":"the-white-whale","sol-agenda-47":"agenda-47","neutrino-dollar":"neutrino-usd","sol-hosico":"hosico","sol-war":"war","sol-make-aliens-great-again":"make-aliens-great-again","sol-labubu-xyz":"labubu-xyz","sol-uranus-coin":"uranus-coin","sol-nobody-sausage":"nobody-sausage","sol-zeta":"zeta","sol-estatex":"estatex","bitcoin-standard-hashrate-token":"btc-standard-hashrate-token","sol-moonpig":"moonpig","epns":"push","ethos":"voyager-token","sol-kokok-the-roach":"kokok-the-roach","sol-agi-alpha-agent":"agi-alpha-agent","perl-eco":"perlin","sol-lolonsol":"lolonsol","shroom-finance":"niftyx-protocol","chronotech":"chrono-tech","sol-launch-coin-on-believe":"launch-coin-on-believe","sol-startupcoin":"startupcoin","p-ixt-token":"ix-token","sol-hyperpigmentation":"hyperpigmentation","sol-cudis":"cudis","sol-yeti":"yeti","sol-2131kobushide":"2131kobushide","sol-dinosol":"dinosol","p-klima-dao":"klimadao","sol-ani-grok-companion":"ani-grok-companion","sol-bullish-degen":"bullish-degen","sol-umbra":"umbra","reddcoin":"redd","stasis-euro":"stasis-eurs","mantra-dao":"mantra","yobit":"yobit-token","bnb-swipe":"sxp","swipe":"sxp"} as Record<string, undefined | string> // NOTE: Appending list during build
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
