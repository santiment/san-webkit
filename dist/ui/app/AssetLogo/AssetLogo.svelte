<script module lang="ts">
  const CHAIN_REGEX = /^((a|o|p|arb|bnb|sol)-)/
  const STATIC_ASSET_LOGO = {"chain-key-usdt":"tether","sol-tether":"tether","chain-key-usdc":"usd-coin","sol-usd-coin":"usd-coin","binance-coin":"bnb","toncoin":"gram","hedera-hashgraph":"hedera","crypto-com-coin":"cronos","staked-ethena":"ethena","sol-pump-fun":"pump-fun","gatechain-token":"gatetoken","p-matic-network":"polygon-ecosystem-token","injective-protocol":"injective","blockstack":"stacks","file-coin":"filecoin","sol-raydium":"raydium","sol-first-digital-usd":"first-digital-usd","luna":"terra-luna","arb-curve":"curve-dao-token","curve":"curve-dao-token","sol-monad":"monad","o-optimism":"optimism-ethereum","sol-soon":"soon","floki-inu-v2":"floki-inu","sol-zebec-network":"zebec-network","sol-meteora":"meteora","sol-theuselesscoin":"theuselesscoin","eigenlayer":"eigencloud","zencash":"horizen","gala-v2":"gala","sol-backpack-exchange":"backpack-exchange","sol-yzy":"yzy","bnb-cross-protocol":"cross","sol-collector-crypt":"collector-crypt","sol-doublezero":"doublezero","sol-solana-mobile-seeker":"solana-mobile-seeker","sol-stonk-fun":"stonk-fun","o-synthetix-network-token":"synthetix","arb-sushi":"sushiswap","bnb-sushi":"bsc-sushi","sushi":"sushiswap","sol-ore-new":"ore-new","rif-token":"rsk-infrastructure-framework","bnb-attestation-service":"bnb-attestation-service","uquid_coin":"uquid-coin","funfair":"funtoken","sol-loaded-lions":"loaded-lions","sol-huma-finance":"huma-finance","story-protocol":"data-network","hive":"hive-blockchain","sol-anonymous-cat":"anonymous-cat","bounce":"bounce-token","small-love-potion":"smooth-love-potion","dia-data":"dia","zcoin":"firo","smart-bitcoin":"rsk-smart-bitcoin","sol-the-black-bull":"the-black-bull","sol-graphite-protocol":"graphite-protocol","xion":"verona","sol-humidifi":"humidifi","omisego":"omg","scroll-v2":"scroll","sol-dowge":"dowge","melon":"enzyme","sol-avici":"avici","aavegotchi-ghst-token":"aavegotchi","sun-contract":"suncontract","argentinefootballassociationfantoken":"argentine-football-association-fan-token","sol-mori-coin":"mori-coin","sol-unstable-coin-sol":"unstable-coin-sol","quantixai":"quantix-finance","monolith":"tokencard","sol-verse-world":"verse-world","sol-mobyscreener":"mobyscreener","terra-virtua-kolekt":"vanar","forceprotocol":"the-force-protocol","ton-crystal":"everscale","neutrino-dollar":"neutrino-usd","sol-agenda-47":"agenda-47","sol-hosico":"hosico","sol-the-white-whale":"the-white-whale","sol-uranus-coin":"uranus-coin","sol-war":"war","sol-nietzschean-penguin":"nietzschean-penguin","sol-make-aliens-great-again":"make-aliens-great-again","sol-labubu-xyz":"labubu-xyz","sol-nobody-sausage":"nobody-sausage","sol-zeta":"zeta","sol-estatex":"estatex","epns":"push","sol-moonpig":"moonpig","bitcoin-standard-hashrate-token":"btc-standard-hashrate-token","ethos":"voyager-token","sol-kokok-the-roach":"kokok-the-roach","sol-agi-alpha-agent":"agi-alpha-agent","perl-eco":"perlin","sol-lolonsol":"lolonsol","chronotech":"chrono-tech","shroom-finance":"niftyx-protocol","sol-launch-coin-on-believe":"launch-coin-on-believe","sol-cudis":"cudis","sol-startupcoin":"startupcoin","sol-hyperpigmentation":"hyperpigmentation","p-ixt-token":"ix-token","sol-yeti":"yeti","sol-2131kobushide":"2131kobushide","sol-dinosol":"dinosol","p-klima-dao":"klimadao","sol-ani-grok-companion":"ani-grok-companion","sol-bullish-degen":"bullish-degen","sol-umbra":"umbra","reddcoin":"redd","stasis-euro":"stasis-eurs","mantra-dao":"mantra","yobit":"yobit-token","bnb-swipe":"sxp","swipe":"sxp"} as Record<string, undefined | string> // NOTE: Appending list during build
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
