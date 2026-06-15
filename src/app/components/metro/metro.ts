import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Light } from '../light/light';

@Component({
  selector: 'app-metro',
  imports: [FormsModule, Light],
  standalone: true,
  templateUrl: './metro.html',
  styleUrl: './metro.css',
})
export class Metro {
  bpm = 120; //speed
  beatsinbar = []; //number of beats in bar as array for adding light circles
  timesig = { top: 4, bottom: 4 }; //timesig as top/bottom
  metronome = 0; //stores id of interval timer
  running = false; //if metronome if running
  beat = signal(1); //which beat currently on
  audioContext = new AudioContext(); //used for the click sound

  //start metronome
  start() {
    const ms = 60000 / this.bpm; //get time between each beat
    this.running = true; //set to running
    this.metronome = setInterval(() => {
      //update every interval
      this.updateBeat(); //and store interval id in this.metronome
      this.playClick(); //play click sound
    }, ms);
  }

  //stop metronome
  stop() {
    clearInterval(this.metronome); //stop interval running
    this.running = false; //set false
    this.beat = signal(1); //reset beat
  }

  //toggle metronome on/off
  toggle() {
    if (this.running) {
      //stop if running else stop
      this.stop();
    } else {
      this.start();
    }
  }

  //get array of each beat in the bar e.g 4/4 = [1,2,3,4]
  getBeatsInBar() {
    return Array.from({ length: this.timesig.top }, (_, i) => i + 1);
  } //used for putting in lights for visual of which beat is on

  updateBeat() {
    //move to next beat or wrap to start
    this.beat.update((v) => (v < this.timesig.top ? v + 1 : 1));
  }

  bpmIncrease() {
    this.bpm++;
  }

  bpmDecrease() {
    this.bpm--;
  }

  //play the click sound using an oscillator
  playClick() {
    const accent = this.beat() === 1; //if beat one, accent true

    const osc = this.audioContext.createOscillator(); //create oscillator
    const gain = this.audioContext.createGain();

    osc.connect(gain); //connect stuff together
    gain.connect(this.audioContext.destination);

    osc.frequency.value = accent ? 1500 : 1000; //higher frequency on accent
    gain.gain.setValueAtTime(accent ? 0.2 : 0.1, this.audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.05);

    osc.start();
    osc.stop(this.audioContext.currentTime + 0.05);
  }
}
