<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01//EN" "http://www.w3.org/TR/html4/strict.dtd">
<html>
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
  <meta http-equiv="Content-Style-Type" content="text/css">
  <title></title>
  <meta name="Generator" content="Cocoa HTML Writer">
  <meta name="CocoaVersion" content="2685.4">
  <style type="text/css">
    p.p1 {margin: 0.0px 0.0px 0.0px 0.0px; font: 12.0px Helvetica}
    p.p2 {margin: 0.0px 0.0px 0.0px 0.0px; font: 12.0px Helvetica; min-height: 14.0px}
  </style>
</head>
<body>
<p class="p1">let currentQuestions = [];</p>
<p class="p1">let score = 0;</p>
<p class="p1">let currentIndex = 0;</p>
<p class="p1">let playerName = "";</p>
<p class="p2"><br></p>
<p class="p1">// Load High Score immediately</p>
<p class="p1">const highScoredDisplay = document.getElementById('high-score-display');</p>
<p class="p1">highScoredDisplay.innerText = localStorage.getItem('fcHighScore') || 0;</p>
<p class="p2"><br></p>
<p class="p1">async function startQuiz() {</p>
<p class="p1"><span class="Apple-converted-space">    </span>playerName = document.getElementById('player-name').value;</p>
<p class="p1"><span class="Apple-converted-space">    </span>if (!playerName) return alert("Please enter your name first!");</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">    </span>// Load questions from our file</p>
<p class="p1"><span class="Apple-converted-space">    </span>const response = await fetch('questions.json');</p>
<p class="p1"><span class="Apple-converted-space">    </span>const data = await response.json();</p>
<p class="p2"><span class="Apple-converted-space">    </span></p>
<p class="p1"><span class="Apple-converted-space">    </span>// Choose level (Logic can be added here to let user pick, defaulting to 'easy' for now)</p>
<p class="p1"><span class="Apple-converted-space">    </span>currentQuestions = data.easy;<span class="Apple-converted-space"> </span></p>
<p class="p2"><span class="Apple-converted-space">    </span></p>
<p class="p1"><span class="Apple-converted-space">    </span>// Hide startup, show quiz</p>
<p class="p1"><span class="Apple-converted-space">    </span>document.getElementById('setup-screen').classList.add('hidden');</p>
<p class="p1"><span class="Apple-converted-space">    </span>document.getElementById('quiz-screen').classList.remove('hidden');</p>
<p class="p1"><span class="Apple-converted-space">    </span>document.getElementById('display-name').innerText = playerName;</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">    </span>// Start FC Mobile Music</p>
<p class="p1"><span class="Apple-converted-space">    </span>const music = document.getElementById('bg-music');</p>
<p class="p1"><span class="Apple-converted-space">    </span>music.play().catch(() =&gt; console.log("User interaction required for audio"));</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">    </span>loadQuestion();</p>
<p class="p1">}</p>
<p class="p2"><br></p>
<p class="p1">function loadQuestion() {</p>
<p class="p1"><span class="Apple-converted-space">    </span>if (currentIndex &gt;= currentQuestions.length) {</p>
<p class="p1"><span class="Apple-converted-space">        </span>alert(`Game Over, ${playerName}! Your score: ${score}`);</p>
<p class="p1"><span class="Apple-converted-space">        </span>saveHighScore(score);</p>
<p class="p1"><span class="Apple-converted-space">        </span>location.reload();</p>
<p class="p1"><span class="Apple-converted-space">        </span>return;</p>
<p class="p1"><span class="Apple-converted-space">    </span>}</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">    </span>const q = currentQuestions[currentIndex];</p>
<p class="p1"><span class="Apple-converted-space">    </span>document.getElementById('q-text').innerText = q.question;</p>
<p class="p1"><span class="Apple-converted-space">    </span>document.getElementById('q-image').src = q.image;</p>
<p class="p2"><span class="Apple-converted-space">    </span></p>
<p class="p1"><span class="Apple-converted-space">    </span>const container = document.getElementById('options-container');</p>
<p class="p1"><span class="Apple-converted-space">    </span>container.innerHTML = ''; // Clear old buttons</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">    </span>q.options.forEach(opt =&gt; {</p>
<p class="p1"><span class="Apple-converted-space">        </span>const btn = document.createElement('button');</p>
<p class="p1"><span class="Apple-converted-space">        </span>btn.innerText = opt;</p>
<p class="p1"><span class="Apple-converted-space">        </span>btn.onclick = () =&gt; checkAnswer(opt, q.answer);</p>
<p class="p1"><span class="Apple-converted-space">        </span>container.appendChild(btn);</p>
<p class="p1"><span class="Apple-converted-space">    </span>});</p>
<p class="p1">}</p>
<p class="p2"><br></p>
<p class="p1">function checkAnswer(selected, correct) {</p>
<p class="p1"><span class="Apple-converted-space">    </span>if (selected === correct) {</p>
<p class="p1"><span class="Apple-converted-space">        </span>score += 10;</p>
<p class="p1"><span class="Apple-converted-space">        </span>alert("Correct!");</p>
<p class="p1"><span class="Apple-converted-space">    </span>} else {</p>
<p class="p1"><span class="Apple-converted-space">        </span>alert("Wrong! The answer was " + correct);</p>
<p class="p1"><span class="Apple-converted-space">    </span>}</p>
<p class="p1"><span class="Apple-converted-space">    </span>currentIndex++;</p>
<p class="p1"><span class="Apple-converted-space">    </span>loadQuestion();</p>
<p class="p1">}</p>
<p class="p2"><br></p>
<p class="p1">function saveHighScore(finalScore) {</p>
<p class="p1"><span class="Apple-converted-space">    </span>let currentHigh = localStorage.getItem('fcHighScore') || 0;</p>
<p class="p1"><span class="Apple-converted-space">    </span>if (finalScore &gt; parseInt(currentHigh)) {</p>
<p class="p1"><span class="Apple-converted-space">        </span>localStorage.setItem('fcHighScore', finalScore);</p>
<p class="p1"><span class="Apple-converted-space">        </span>localStorage.setItem('fcHighName', playerName);</p>
<p class="p1"><span class="Apple-converted-space">    </span>}</p>
<p class="p1">}</p>
</body>
</html>
