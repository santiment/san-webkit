<script module lang="ts">
  const CHAIN_REGEX = /^((a|o|p|arb|bnb|sol)-)/
  const STATIC_ASSET_LOGO = {"chain-key-usdt":"tether","sol-tether":"tether","chain-key-usdc":"usd-coin","sol-usd-coin":"usd-coin","binance-coin":"bnb","toncoin":"gram","hedera-hashgraph":"hedera","crypto-com-coin":"cronos","staked-ethena":"ethena","sol-pump-fun":"pump-fun","gatechain-token":"gatetoken","p-matic-network":"polygon-ecosystem-token","injective-protocol":"injective","file-coin":"filecoin","blockstack":"stacks","sol-raydium":"raydium","sol-first-digital-usd":"first-digital-usd","sol-monad":"monad","arb-curve":"curve-dao-token","curve":"curve-dao-token","luna":"terra-luna","o-optimism":"optimism-ethereum","floki-inu-v2":"floki-inu","sol-soon":"soon","sol-zebec-network":"zebec-network","sol-fight-id":"fight-id","sol-meteora":"meteora","sol-theuselesscoin":"theuselesscoin","eigenlayer":"eigencloud","zencash":"horizen","gala-v2":"gala","sol-backpack-exchange":"backpack-exchange","sol-yzy":"yzy","sol-launch-coin-on-believe":"launch-coin-on-believe","sol-collector-crypt":"collector-crypt","bnb-cross-protocol":"cross","sol-doublezero":"doublezero","sol-solana-mobile-seeker":"solana-mobile-seeker","sol-stonk-fun":"stonk-fun","o-synthetix-network-token":"synthetix","sol-ore-new":"ore-new","rif-token":"rsk-infrastructure-framework","arb-sushi":"sushiswap","bnb-sushi":"bsc-sushi","sushi":"sushiswap","bnb-attestation-service":"bnb-attestation-service","funfair":"funtoken","uquid_coin":"uquid-coin","sol-loaded-lions":"loaded-lions","story-protocol":"data-network","sol-huma-finance":"huma-finance","hive":"hive-blockchain","bounce":"bounce-token","small-love-potion":"smooth-love-potion","sol-anonymous-cat":"anonymous-cat","dia-data":"dia","smart-bitcoin":"rsk-smart-bitcoin","zcoin":"firo","xion":"verona","sol-the-black-bull":"the-black-bull","sol-graphite-protocol":"graphite-protocol","sol-humidifi":"humidifi","omisego":"omg","scroll-v2":"scroll","melon":"enzyme","sol-dowge":"dowge","sol-avici":"avici","aavegotchi-ghst-token":"aavegotchi","quantixai":"quantix-finance","sun-contract":"suncontract","argentinefootballassociationfantoken":"argentine-football-association-fan-token","sol-mori-coin":"mori-coin","monolith":"tokencard","sol-unstable-coin-sol":"unstable-coin-sol","sol-verse-world":"verse-world","sol-mobyscreener":"mobyscreener","terra-virtua-kolekt":"vanar","sol-nietzschean-penguin":"nietzschean-penguin","sol-the-white-whale":"the-white-whale","ton-crystal":"everscale","sol-agenda-47":"agenda-47","sol-hosico":"hosico","neutrino-dollar":"neutrino-usd","sol-war":"war","sol-make-aliens-great-again":"make-aliens-great-again","sol-labubu-xyz":"labubu-xyz","sol-uranus-coin":"uranus-coin","sol-nobody-sausage":"nobody-sausage","sol-estatex":"estatex","sol-zeta":"zeta","bitcoin-standard-hashrate-token":"btc-standard-hashrate-token","sol-moonpig":"moonpig","epns":"push","ethos":"voyager-token","sol-kokok-the-roach":"kokok-the-roach","sol-agi-alpha-agent":"agi-alpha-agent","perl-eco":"perlin","sol-lolonsol":"lolonsol","shroom-finance":"niftyx-protocol","forceprotocol":"the-force-protocol","chronotech":"chrono-tech","sol-startupcoin":"startupcoin","p-ixt-token":"ix-token","sol-cudis":"cudis","sol-hyperpigmentation":"hyperpigmentation","sol-yeti":"yeti","sol-2131kobushide":"2131kobushide","sol-dinosol":"dinosol","p-klima-dao":"klimadao","sol-ani-grok-companion":"ani-grok-companion","sol-bullish-degen":"bullish-degen","sol-umbra":"umbra","reddcoin":"redd","yobit":"yobit-token","stasis-euro":"stasis-eurs","bnb-swipe":"sxp","swipe":"sxp","mantra-dao":"mantra"} as Record<string, undefined | string> // NOTE: Appending list during build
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
