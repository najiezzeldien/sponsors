import { defineConfig, tierPresets } from 'sponsorkit'

export default defineConfig({
  github: {
    login: 'najiezzeldien',
    type: 'user',
  },
  width: 800,
  formats: ['svg'],
  outputDir: '.',
  name: 'sponsors',
  tiers: [
    {
      title: 'Past Sponsors',
      monthlyDollars: -1,
      preset: tierPresets.xs,
    },
    {
      title: 'Community Supporters',
      preset: tierPresets.base,
    },
    {
      title: 'Pro Backers',
      monthlyDollars: 25,
      preset: tierPresets.medium,
    },
    {
      title: 'Enterprise Sponsors',
      monthlyDollars: 150,
      preset: tierPresets.xl,
    },
  ],
})
