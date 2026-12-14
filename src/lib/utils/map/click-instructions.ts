import { toast } from 'svelte-sonner';
import CustomToast from '$lib/components/ui/sonner/CustomToast.svelte';
import { get } from 'svelte/store';
import {
	helpTracker,
	isLoadingProvenance,
	species_scenario_A,
	toastIds
} from '$lib/stores/map-store';
import { helpActive } from '$lib/stores/starter-guide';
import type { Unsubscriber } from 'svelte/store';

export default function setClickInstructions() {
	// Show toasts as click - tour
	let unsubscribeHelpTracker: Unsubscriber | undefined;

	function clearToasts() {
		get(toastIds).forEach((id) => toast.dismiss(id));
		toastIds.set([]);
	}

	function rememberToast(id: string | number) {
		toastIds.update((ids) => [...ids, id]);
	}

	unsubscribeHelpTracker = helpTracker.subscribe((value) => {
		if (value == 0) {
			// First step - select location
			clearToasts();
			const id = toast.message(CustomToast, {
				componentProps: {
					description:
						'Click <strong>Location</strong>. <br/>Select a point via the map or search box and confirm.'
				},
				duration: Infinity
			});
			rememberToast(id);
		} else if (value == 1) {
			// select species
			clearToasts();
			const id = toast.message(CustomToast, {
				componentProps: {
					description:
						'Select a <strong>species</strong>. <br/>You can compare suitability and productivity in a graph and on the map.'
				},
				duration: Infinity
			});
			rememberToast(id);
		} else if (value == 2) {
			// compare two datasets
			clearToasts();
			const id = toast.message(CustomToast, {
				componentProps: {
					description:
						'You can <strong>compare</strong> productivity and suitability between species. <br/>To enable the slider, click Compare at the bottom.'
				},
				duration: Infinity
			});
			rememberToast(id);
		} else if (value == 2.1) {
			// compare two datasets
			clearToasts();
			const id = toast.message(CustomToast, {
				componentProps: {
					description:
						'You can <strong>adjust</strong> climate scenarios, species, year and data basis by clicking the pills at the bottom.'
				},
				duration: Infinity
			});
			rememberToast(id);
		} else if (value == 3) {
			// compare two datasets
			clearToasts();
			const id = toast.message(CustomToast, {
				componentProps: {
					description:
						'Click <strong>Composition</strong> to discover suitable compositions of different species.'
				},
				duration: Infinity
			});
			rememberToast(id);
		} else if (value == 4) {
			// show detailed mixtures
			clearToasts();
			const id = toast.message(CustomToast, {
				componentProps: {
					description:
						'Composition groups are based on species association mining, identifying common co-occurring species. Click on the group for details.'
				},
				duration: Infinity
			});
			rememberToast(id);
		} else if (value == 5) {
			// get provenance
			clearToasts();
			const id = toast.message(CustomToast, {
				componentProps: {
					description:
						'Get suitable seeds for the selected main species. <br/>Close Species Compositions and click <strong>Provenance</strong>.' +
						`${get(species_scenario_A)?.cluster_band == null ? `<br/><br/>Warning! ${get(species_scenario_A)?.species_name} has no provenance data. Select a different species or proceed.` : ''}`
				},
				duration: Infinity
			});
			rememberToast(id);
		} else if (value == 6 && !get(isLoadingProvenance)) {
			// get provenance
			clearToasts();
			const id = toast.message(CustomToast, {
				componentProps: {
					description:
						get(species_scenario_A)?.cluster_band != null
							? 'A subset of seed stands will be saved in the output. <strong>Export the report</strong> to view the most suitable ones.'
							: '<strong>Generate a report</strong> to export the analysis.'
				},
				duration: Infinity
			});
			rememberToast(id);
		} else if (value == 7) {
			// get provenance
			clearToasts();
			helpActive.set(false);
			toast.message(CustomToast, {
				componentProps: {
					title: 'Tour is finished',
					description: 'If you need more help with a step go back and click help button again.'
				},
				duration: Infinity
			});
		} else {
			clearToasts();
		}
	});

	helpActive.subscribe((value) => {
		if (!value) {
			clearToasts();
			unsubscribeHelpTracker?.();
			unsubscribeHelpTracker = undefined;
		}
	});
}
