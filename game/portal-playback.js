// Dedicated native transition cue. One active generation; bounded startup retry.
export function createPortalPlayback(player, allowed, options = {}) {
  const sleep = options.sleep || (ms => new Promise(resolve => setTimeout(resolve, ms)));
  const warn = options.warn || (error => console.warn('Portal audio startup failed', error));
  let generation = 0;
  function cancel() {
    generation++;
    try { player.pause(); } catch (error) { warn(error); }
  }
  async function start() {
    cancel();
    const token = generation;
    const valid = () => token === generation && allowed();
    for (let attempt = 0; attempt < 3 && valid(); attempt++) {
      try {
        if (attempt && (player.playing || player.currentTime > .03)) return true;
        // Wait briefly for outgoing player pauses to reach the native audio session.
        if (!attempt) await sleep(65);
        if (!valid()) return false;
        await player.seekTo(0);
        if (!valid()) return false;
        player.play();
        await sleep(180);
        if (!valid()) return false;
        if (player.playing || player.currentTime > .03) return true;
      } catch (error) { warn(error); }
      if (valid()) await sleep(90);
    }
    if (valid()) warn(new Error('Portal did not report playback after three attempts'));
    return false;
  }
  return {start, cancel};
}
