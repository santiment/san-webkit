<script module lang="ts">
  const CHAIN_REGEX = /^((a|o|p|arb|bnb|sol)-)/
  const STATIC_ASSET_LOGO = {"chain-key-usdt":"tether","sol-tether":"tether","binance-coin":"bnb","chain-key-usdc":"usd-coin","sol-usd-coin":"usd-coin","toncoin":"gram","hedera-hashgraph":"hedera","crypto-com-coin":"cronos","staked-ethena":"ethena","sol-pump-fun":"pump-fun","p-matic-network":"polygon-ecosystem-token","gatechain-token":"gatetoken","injective-protocol":"injective","blockstack":"stacks","file-coin":"filecoin","sol-raydium":"raydium","sol-first-digital-usd":"first-digital-usd","arb-curve":"curve-dao-token","curve":"curve-dao-token","luna":"terra-luna","sol-monad":"monad","sol-soon":"soon","sol-zebec-network":"zebec-network","o-optimism":"optimism-ethereum","floki-inu-v2":"floki-inu","eigenlayer":"eigencloud","sol-meteora":"meteora","sol-theuselesscoin":"theuselesscoin","gala-v2":"gala","zencash":"horizen","sol-backpack-exchange":"backpack-exchange","sol-launch-coin-on-believe":"launch-coin-on-believe","sol-yzy":"yzy","bnb-cross-protocol":"cross","sol-collector-crypt":"collector-crypt","sol-doublezero":"doublezero","o-synthetix-network-token":"synthetix","sol-solana-mobile-seeker":"solana-mobile-seeker","arb-sushi":"sushiswap","bnb-sushi":"bsc-sushi","sushi":"sushiswap","sol-ore-new":"ore-new","rif-token":"rsk-infrastructure-framework","bnb-attestation-service":"bnb-attestation-service","uquid_coin":"uquid-coin","story-protocol":"data-network","sol-huma-finance":"huma-finance","funfair":"funtoken","sol-loaded-lions":"loaded-lions","sol-stonk-fun":"stonk-fun","hive":"hive-blockchain","bounce":"bounce-token","sol-anonymous-cat":"anonymous-cat","small-love-potion":"smooth-love-potion","dia-data":"dia","smart-bitcoin":"rsk-smart-bitcoin","zcoin":"firo","sol-the-black-bull":"the-black-bull","ethos":"voyager-token","xion":"verona","sol-graphite-protocol":"graphite-protocol","sol-humidifi":"humidifi","omisego":"omg","melon":"enzyme","scroll-v2":"scroll","sol-avici":"avici","sol-dowge":"dowge","aavegotchi-ghst-token":"aavegotchi","quantixai":"quantix-finance","sol-mori-coin":"mori-coin","argentinefootballassociationfantoken":"argentine-football-association-fan-token","sun-contract":"suncontract","sol-unstable-coin-sol":"unstable-coin-sol","monolith":"tokencard","sol-verse-world":"verse-world","sol-mobyscreener":"mobyscreener","terra-virtua-kolekt":"vanar","forceprotocol":"the-force-protocol","neutrino-dollar":"neutrino-usd","ton-crystal":"everscale","sol-the-white-whale":"the-white-whale","sol-agenda-47":"agenda-47","sol-hosico":"hosico","sol-war":"war","sol-nietzschean-penguin":"nietzschean-penguin","sol-make-aliens-great-again":"make-aliens-great-again","sol-nobody-sausage":"nobody-sausage","sol-labubu-xyz":"labubu-xyz","sol-uranus-coin":"uranus-coin","sol-estatex":"estatex","sol-zeta":"zeta","bitcoin-standard-hashrate-token":"btc-standard-hashrate-token","epns":"push","sol-moonpig":"moonpig","sol-kokok-the-roach":"kokok-the-roach","perl-eco":"perlin","sol-agi-alpha-agent":"agi-alpha-agent","sol-lolonsol":"lolonsol","shroom-finance":"niftyx-protocol","chronotech":"chrono-tech","sol-cudis":"cudis","sol-startupcoin":"startupcoin","p-ixt-token":"ix-token","sol-hyperpigmentation":"hyperpigmentation","sol-yeti":"yeti","sol-2131kobushide":"2131kobushide","sol-dinosol":"dinosol","p-klima-dao":"klimadao","sol-ani-grok-companion":"ani-grok-companion","sol-bullish-degen":"bullish-degen","sol-umbra":"umbra","reddcoin":"redd","stasis-euro":"stasis-eurs","yobit":"yobit-token","mantra-dao":"mantra","bnb-swipe":"sxp","swipe":"sxp"} as Record<string, undefined | string> // NOTE: Appending list during build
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
