// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-973n039x.js
// Offset: 9436419
// Region: 9436449 to 9437339

   *  `} void (async () => {
  await 0
  say('job')
  await new Promise(resolve => { wake = resolve }).then(() => say('woken'))
  await later()
  say('replied')
  await {
    then(resolve) {
      say(Object.getPrototypeOf(resolve) === Function.prototype ? 'own' : 'foreign')
      resolve()
    },
  }
})()    i- class Passing extends Promise {
  static get [Symbol.species]() {
    return function (start) { start(() => passed(), () => {}) }
  }
}
void new Passing(resolve => { pass = resolve }).then()      wake(); pass(); jobsFollow()N  \  void Promise.resolve().then(() => {
  try {
    for (const end = Date.now() +   ?  ! ; Date.now() < end; );
  } finally {
    outlived = true
  }
})    j typeof    IU  === 'function' &&
  Object.isFrozen(Error) &&
  typeof Error.prepareStackTrace === 'function' &&
  !new Error().stack.includes('runInContext') %  k file://