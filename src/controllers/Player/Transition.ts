import type Transitions from '../../repositories/Transitions/Transitions';
import type { TransitionIndex } from '../../repositories/Transitions/types';

export default class PlayerTransition {
	current: TransitionIndex | null = null;
	last: TransitionIndex | null = null;

	reset() {
		this.current = null;
		this.last = null;
	}

	init(transitions: Transitions) {
		this.last = transitions.getLast();
	}

	setCurrentFinished() {
		this.last = this.current;
		this.current = null;
	}
}
