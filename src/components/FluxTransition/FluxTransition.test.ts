import { mount } from '@vue/test-utils';
import { defineComponent, h, markRaw, nextTick } from 'vue';
import { Img } from '../../resources';
import { Size } from '../../shared';
import FluxTransition from './FluxTransition.vue';

const transitionDuration = 100;

const Transition = markRaw(
	defineComponent({
		setup(_, { expose }) {
			expose({
				totalDuration: transitionDuration,
				onPlay: vi.fn(),
			});

			return () => h('div');
		},
	}),
);

function mountTransition() {
	return mount(FluxTransition, {
		props: {
			size: new Size({ width: 640, height: 360 }),
			transition: Transition,
			from: new Img('/from.jpg'),
			to: new Img('/to.jpg'),
		},
	});
}

describe('components: FluxTransition', () => {
	beforeEach(() => {
		vi.useFakeTimers();
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	it('emits end when its timer finishes', async () => {
		const wrapper = mountTransition();
		await nextTick();

		await wrapper.vm.start();
		vi.advanceTimersByTime(transitionDuration);

		expect(wrapper.emitted('end')).toHaveLength(1);
	});

	it('cancels its timer when unmounted', async () => {
		const wrapper = mountTransition();
		await nextTick();

		await wrapper.vm.start();
		wrapper.unmount();
		vi.advanceTimersByTime(transitionDuration);

		expect(wrapper.emitted('end')).toBeUndefined();
	});
});
