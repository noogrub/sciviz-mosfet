const button = document.getElementById('prepare');
const download = document.getElementById('original');
const statusText = document.getElementById('progress');
button.hidden = false;
button.addEventListener('click', async () => {
  button.disabled = true;
  const parts = [];
  try {
    for (let i = 0; i < 6; i++) {
      statusText.textContent = 'Loading 4K movie (' + (i+1) + ' of 6)…';
      const response = await fetch('media/4k-0' + i);
      if (!response.ok) throw Error('Missing part');
      parts.push(await response.blob());
    }
    const movie = new Blob(parts, {type:'video/mp4'});
    if (movie.size !== 64776998) throw Error('Incomplete movie');
    download.href = URL.createObjectURL(movie);
    download.hidden = false;
    button.hidden = true;
    statusText.textContent = '4K movie ready.';
    download.focus();
  } catch {
    statusText.textContent = 'Could not load the 4K file. Please retry or download the HD version.';
    button.disabled = false;
  }
});
