<script module lang="ts">
  const CHAIN_REGEX = /^((a|o|p|arb|bnb|sol)-)/
  const STATIC_ASSET_LOGO = {"chain-key-usdt":"tether","sol-tether":"tether","chain-key-usdc":"usd-coin","sol-usd-coin":"usd-coin","binance-coin":"bnb","toncoin":"gram","hedera-hashgraph":"hedera","crypto-com-coin":"cronos","staked-ethena":"ethena","sol-pump-fun":"pump-fun","gatechain-token":"gatetoken","p-matic-network":"polygon-ecosystem-token","injective-protocol":"injective","blockstack":"stacks","file-coin":"filecoin","sol-raydium":"raydium","sol-first-digital-usd":"first-digital-usd","luna":"terra-luna","arb-curve":"curve-dao-token","curve":"curve-dao-token","sol-monad":"monad","sol-zebec-network":"zebec-network","sol-soon":"soon","o-optimism":"optimism-ethereum","floki-inu-v2":"floki-inu","sol-yzy":"yzy","sol-meteora":"meteora","sol-theuselesscoin":"theuselesscoin","eigenlayer":"eigencloud","zencash":"horizen","gala-v2":"gala","sol-backpack-exchange":"backpack-exchange","sol-collector-crypt":"collector-crypt","bnb-cross-protocol":"cross","sol-doublezero":"doublezero","sol-solana-mobile-seeker":"solana-mobile-seeker","sol-stonk-fun":"stonk-fun","o-synthetix-network-token":"synthetix","sol-ore-new":"ore-new","arb-sushi":"sushiswap","bnb-sushi":"bsc-sushi","sushi":"sushiswap","rif-token":"rsk-infrastructure-framework","funfair":"funtoken","bnb-attestation-service":"bnb-attestation-service","uquid_coin":"uquid-coin","story-protocol":"data-network","sol-loaded-lions":"loaded-lions","sol-huma-finance":"huma-finance","hive":"hive-blockchain","bounce":"bounce-token","small-love-potion":"smooth-love-potion","sol-anonymous-cat":"anonymous-cat","dia-data":"dia","zcoin":"firo","xion":"verona","smart-bitcoin":"rsk-smart-bitcoin","sol-the-black-bull":"the-black-bull","quantixai":"quantix-finance","sol-graphite-protocol":"graphite-protocol","sol-humidifi":"humidifi","omisego":"omg","scroll-v2":"scroll","melon":"enzyme","sol-dowge":"dowge","sol-avici":"avici","aavegotchi-ghst-token":"aavegotchi","sun-contract":"suncontract","argentinefootballassociationfantoken":"argentine-football-association-fan-token","sol-mori-coin":"mori-coin","monolith":"tokencard","sol-unstable-coin-sol":"unstable-coin-sol","sol-verse-world":"verse-world","sol-mobyscreener":"mobyscreener","terra-virtua-kolekt":"vanar","sol-nietzschean-penguin":"nietzschean-penguin","ton-crystal":"everscale","sol-the-white-whale":"the-white-whale","sol-agenda-47":"agenda-47","sol-hosico":"hosico","neutrino-dollar":"neutrino-usd","sol-war":"war","sol-make-aliens-great-again":"make-aliens-great-again","sol-uranus-coin":"uranus-coin","sol-labubu-xyz":"labubu-xyz","sol-nobody-sausage":"nobody-sausage","sol-estatex":"estatex","sol-zeta":"zeta","sol-moonpig":"moonpig","epns":"push","ethos":"voyager-token","bitcoin-standard-hashrate-token":"btc-standard-hashrate-token","sol-kokok-the-roach":"kokok-the-roach","sol-agi-alpha-agent":"agi-alpha-agent","perl-eco":"perlin","sol-lolonsol":"lolonsol","shroom-finance":"niftyx-protocol","chronotech":"chrono-tech","forceprotocol":"the-force-protocol","sol-cudis":"cudis","sol-launch-coin-on-believe":"launch-coin-on-believe","sol-startupcoin":"startupcoin","p-ixt-token":"ix-token","sol-hyperpigmentation":"hyperpigmentation","sol-2131kobushide":"2131kobushide","sol-yeti":"yeti","sol-dinosol":"dinosol","p-klima-dao":"klimadao","sol-bullish-degen":"bullish-degen","sol-ani-grok-companion":"ani-grok-companion","sol-umbra":"umbra","reddcoin":"redd","yobit":"yobit-token","stasis-euro":"stasis-eurs","bnb-swipe":"sxp","swipe":"sxp","mantra-dao":"mantra"} as Record<string, undefined | string> // NOTE: Appending list during build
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
