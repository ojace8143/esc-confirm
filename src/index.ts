/*
 * Confirm prompt cancellation extension
 *
 * Prompts you to press escape again to cancel a prompt to avoid accidental cancellation.
 */

import type {
        ExtensionAPI,
        CustomEditor,
        SessionBeforeSwitchEvent,
        SessionMessageEntry,
} from "@earendil-works/pi-coding-agent";

export default function (pi: ExtensionAPI) {
        pi.on("", () => {});
}
