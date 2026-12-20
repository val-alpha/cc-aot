// Extracted from Claude Code v2.1.337 JIT binary
// Chunk: chunk-8wasqt2f.js
// Offset: 8769199
// Region: 8769229 to 8772119

       = $Ms    " DMs    tc Epc      FMs     HMs      LMs       NMs    A UMs     1 bpc     kpc      wpc    m  CCR_AUTO_MODE_APPLY    7 W no-allow  `ڳ nothing on this runner needs changing; if an admin of your organization wrote the entry, a line break, some emoji or a blank rule can cause this     ^v      [-+]    I SERVER_AUTO_MODE_LISTS_ALL       SERVER_AUTO_MODE_LISTS_NO_ALLOW    J  SERVER_AUTO_MODE_LISTS_NONE    + x-ccs-start-ticket  #  ϙ self_hosted_runners_disabled_by_org    p! dispatch_token_revoked     5 claude_code_self_hosted_runner      
const { writeSync } = require('fs')
let fd, shared, errnos
onmessage = ({ data }) => {
  if (shared === undefined) {
    ;({ fd, shared, errnos } = data)
    Atomics.store(shared, 3, 1)
    return
  }
  let written = 0
  let errno = 0
  while (written < data.length) {
    // Whole lines of at most PIPE_BUF bytes in one write(2), so that another writer to the same
    // pipe cannot land inside one of them, as with one line per write before; a longer line alone.
    let end = Math.min(written + 4096, data.length)
    if (end < data.length) {
      const lastNewline = data.lastIndexOf(10, end - 1)
      end = lastNewline >= written ? lastNewline + 1 : data.indexOf(10, written) + 1 || data.length
    }
    try {
      written += writeSync(fd, data, written, end - written)
    } catch (e) {
      // The description may be non-blocking: in the runner, code that reads process.stderr at
      // import (the debug package) makes stderr so, and process.stdout where no terminal is
      // named in the environment; another holder may too. Then try again in 5 ms.
      if (e.code === 'EAGAIN') {
        Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 5)
      } else if (e.code !== 'EINTR') {
        errno = errnos.indexOf(e.code) + 1 || errnos.length + 1
        break
      }
    }
  }
  Atomics.store(shared, 1, written)
  Atomics.store(shared, 2, errno)
  Atomics.store(shared, 0,  1  ~< )
  Atomics.notify(shared, 0)
  postMessage(0)
}
         [\s@/?#\\:%='"]      tag.forceSignAnnotated     Jœ init.templateDir   Z> gpg.ssh.defaultKeyCommand      :r push.gpgSign    q protocol.fd.allow       protocol.git.allow      # protocol.file.allow    t/ merge.verifySignatures     \ core.attributesFile   7 a hook should `exec` or `wait` for its long-running commands, stop a command's child processes too if it stops that command early, and start a daemon with its output redirected: >/dev/null 2>&1   	  e  increment   	  o decrement   #  -L ^[a-z](?:[a-z0-9_]{0,61}[a-z0-9])?$    \  session_created      no_runner_registered      runner_lost      runner_reported_failure     h server_retry   =' prewarm    M user-message:       openOwn    	 sameFile    writeOnAThread  %  I{ file://