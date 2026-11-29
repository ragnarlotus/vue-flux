import type { VueFluxConfig, VueFluxEmits } from '../../components';
import type { ResourceIndex } from '../../repositories';
import { Timers } from '../';
import Directions from './Directions';
import Player from './Player';
import Statuses from './Statuses';

const config: VueFluxConfig = {
	allowFullscreen: false,
	allowToSkipTransition: true,
	aspectRatio: '16:9',
	autohideTime: 2500,
	autoplay: false,
	bindKeys: false,
	delay: 5000,
	enableGestures: false,
	infinite: true,
	lazyLoad: true,
	lazyLoadAfter: 5,
};

describe('controllers: Player', () => {
	let player: Player;
	let timers: Timers;

	beforeEach(() => {
		timers = new Timers();
		vi.spyOn(timers, 'set').mockImplementation(() => undefined);
		player = new Player(config, timers, vi.fn() as unknown as VueFluxEmits);
	});

	it('accepts zero as the play delay', () => {
		vi.spyOn(player.resources, 'find').mockReturnValue({ options: { delay: 1000 } } as ResourceIndex);

		player.play(Directions.next, 0);

		expect(timers.set).toHaveBeenCalledWith('transition', 0, expect.any(Function));
	});

	it('accepts zero as the resource delay when playing', () => {
		vi.spyOn(player.resources, 'find').mockReturnValue({ options: { delay: 0 } } as ResourceIndex);

		player.play();

		expect(timers.set).toHaveBeenCalledWith('transition', 0, expect.any(Function));
	});

	it('accepts zero as the current resource delay after a transition', async () => {
		player.status.value = Statuses.playing;
		player.resource.current = { index: 0, options: { delay: 0 } } as ResourceIndex;
		player.transition.current = { index: 0, options: {} } as never;

		await player.end();

		expect(timers.set).toHaveBeenCalledWith('transition', 0, expect.any(Function));
	});

	it('waits for show to finish after skipping the current transition', async () => {
		let finishTransition: () => void = () => undefined;
		const transitionFinished = new Promise<void>((resolve) => {
			finishTransition = resolve;
		});

		vi.spyOn(player, 'isReadyToShow')
			.mockReturnValueOnce(true)
			.mockReturnValueOnce(true)
			.mockReturnValue(false);
		player.transition.current = { index: 0, options: {} } as never;
		vi.spyOn(player, 'end')
			.mockResolvedValueOnce(undefined)
			.mockImplementationOnce(async () => {
				await transitionFinished;
				player.transition.current = null;
			});

		let showFinished = false;
		const show = player.show().then(() => {
			showFinished = true;
		});

		await Promise.resolve();
		await Promise.resolve();

		expect(showFinished).toBeFalsy();

		finishTransition();
		await show;

		expect(showFinished).toBeTruthy();
	});
});
