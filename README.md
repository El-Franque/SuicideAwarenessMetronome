#SuicideAwarenessMetronome
Website to access: https://el-franque.github.io/SuicideAwarenessMetronome/
Heavily AI assisted, have it run in the background while you play a game or something to feel the gravity.


Explanation:
Button one:
Makes a sound every 2.2 seconds, which is a sound for each suicide attempt.
`DPS states "For every suicide, there are more than 20 attempts."
  -I couldn't find a source that stated an exact amount, so I ran with a 20:1 ratio as a minimum threshold.

Button two:
Makes a sound every 44 seconds, which is is how often someone commits suicide.
`DPS states "More than 720,000 people die by suicide every year, one person every 40 seconds."
-31536000 (seconds per year) / 720000 (suicides per year) = 43.8, so I used 44 seconds as it is more accurate than 40 seconds.

Sync Button:
Syncs the actively playing buttons. When synced, the overlapping attempt sound is removed to add emphasis that it was a successful attempt.


Why this exists:
It was on my heart to describe how often someone commits suicide, so I put up an Instagram note stating "Could you sleep with an alarm going off every 44 seconds?" and that propelled me to make this website in case anyone wanted a further explanation.


Sources:
https://deathspersecond.com/health/suicide
  -will be referenced as "DPS"
https://www.who.int/news-room/fact-sheets/detail/suicide
  -will be referenced as "WHO"


Additional notes:
  ` = source
  - = note
  The statistics and numbers are approximations
Plans for future updates:
  -Add some stories/explanations to the drop down menu
  -Ensure mobile is supported
  -Test website with friends and try to find bugs/issues
  -Change button 2 to 43800ms instead of 44000ms for accuracy
  -Update README to have more clarity, I'm running off fumes and it is 0130. I apologize.
