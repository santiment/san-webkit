<script module lang="ts">
  const CHAIN_REGEX = /^((a|o|p|arb|bnb|sol)-)/
  const STATIC_ASSET_LOGO = {"chain-key-usdt":"tether","sol-tether":"tether","chain-key-usdc":"usd-coin","sol-usd-coin":"usd-coin","binance-coin":"bnb","toncoin":"gram","hedera-hashgraph":"hedera","crypto-com-coin":"cronos","staked-ethena":"ethena","sol-pump-fun":"pump-fun","p-matic-network":"polygon-ecosystem-token","gatechain-token":"gatetoken","injective-protocol":"injective","blockstack":"stacks","file-coin":"filecoin","sol-raydium":"raydium","sol-first-digital-usd":"first-digital-usd","arb-curve":"curve-dao-token","curve":"curve-dao-token","luna":"terra-luna","sol-monad":"monad","o-optimism":"optimism-ethereum","sol-zebec-network":"zebec-network","sol-soon":"soon","floki-inu-v2":"floki-inu","eigenlayer":"eigencloud","sol-meteora":"meteora","sol-theuselesscoin":"theuselesscoin","gala-v2":"gala","zencash":"horizen","sol-backpack-exchange":"backpack-exchange","sol-yzy":"yzy","bnb-cross-protocol":"cross","sol-collector-crypt":"collector-crypt","sol-doublezero":"doublezero","o-synthetix-network-token":"synthetix","sol-stonk-fun":"stonk-fun","sol-solana-mobile-seeker":"solana-mobile-seeker","arb-sushi":"sushiswap","bnb-sushi":"bsc-sushi","sushi":"sushiswap","sol-ore-new":"ore-new","rif-token":"rsk-infrastructure-framework","bnb-attestation-service":"bnb-attestation-service","uquid_coin":"uquid-coin","sol-huma-finance":"huma-finance","story-protocol":"data-network","funfair":"funtoken","sol-loaded-lions":"loaded-lions","sol-anonymous-cat":"anonymous-cat","hive":"hive-blockchain","bounce":"bounce-token","small-love-potion":"smooth-love-potion","dia-data":"dia","smart-bitcoin":"rsk-smart-bitcoin","zcoin":"firo","sol-the-black-bull":"the-black-bull","sol-graphite-protocol":"graphite-protocol","xion":"verona","quantixai":"quantix-finance","sol-humidifi":"humidifi","omisego":"omg","melon":"enzyme","sol-avici":"avici","scroll-v2":"scroll","sol-dowge":"dowge","aavegotchi-ghst-token":"aavegotchi","argentinefootballassociationfantoken":"argentine-football-association-fan-token","sol-mori-coin":"mori-coin","sun-contract":"suncontract","sol-unstable-coin-sol":"unstable-coin-sol","monolith":"tokencard","sol-verse-world":"verse-world","sol-mobyscreener":"mobyscreener","terra-virtua-kolekt":"vanar","neutrino-dollar":"neutrino-usd","ton-crystal":"everscale","sol-agenda-47":"agenda-47","sol-hosico":"hosico","sol-the-white-whale":"the-white-whale","sol-war":"war","sol-nietzschean-penguin":"nietzschean-penguin","sol-make-aliens-great-again":"make-aliens-great-again","sol-nobody-sausage":"nobody-sausage","sol-labubu-xyz":"labubu-xyz","sol-uranus-coin":"uranus-coin","sol-estatex":"estatex","sol-zeta":"zeta","bitcoin-standard-hashrate-token":"btc-standard-hashrate-token","epns":"push","sol-moonpig":"moonpig","ethos":"voyager-token","sol-kokok-the-roach":"kokok-the-roach","sol-agi-alpha-agent":"agi-alpha-agent","perl-eco":"perlin","sol-lolonsol":"lolonsol","shroom-finance":"niftyx-protocol","chronotech":"chrono-tech","forceprotocol":"the-force-protocol","sol-launch-coin-on-believe":"launch-coin-on-believe","sol-cudis":"cudis","sol-startupcoin":"startupcoin","p-ixt-token":"ix-token","sol-hyperpigmentation":"hyperpigmentation","sol-yeti":"yeti","sol-dinosol":"dinosol","sol-2131kobushide":"2131kobushide","p-klima-dao":"klimadao","sol-ani-grok-companion":"ani-grok-companion","sol-bullish-degen":"bullish-degen","reddcoin":"redd","sol-umbra":"umbra","mantra-dao":"mantra","stasis-euro":"stasis-eurs","yobit":"yobit-token","bnb-swipe":"sxp","swipe":"sxp"} as Record<string, undefined | string> // NOTE: Appending list during build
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
