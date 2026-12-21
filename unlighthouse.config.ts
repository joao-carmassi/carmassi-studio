export default {
  site: 'http://localhost:4321',
  scanner: { ignoreI18nPages: false, dynamicSampling: false, throttle: true },
  puppeteerOptions: { args: ['--no-sandbox'] },
}
