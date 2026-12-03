/*
 * Confirm prompt cancellation extension
 *
 * Prompts you to press escape again to cancel a prompt to avoid accidental cancellation.
 */

/*
 * goal: intercept esc input, show a confirmation, and then cancel if esc is pressed again.
 * confirmation will disappear after 800ms
 */

import { ExtensionAPI, CustomEditor } from "@earendil-works/pi-coding-agent";
import { matchesKey } from "@earendil-works/pi-tui";

// time to press esc twice before prompt cancels
const TIMEOUT = 800;

class EscConfirmEditor extends CustomEditor {
        private esc_pending = false;
        private esc_timer: ReturnType<typeof setTimeout> | undefined;

        // equal to naming a function the same as the class in cpp
        constructor(
                tui: ConstructorParameters<typeof CustomEditor>[0],
                theme: ConstructorParameters<typeof CustomEditor>[1],
                keybindings: ConstructorParameters<typeof CustomEditor>[2],
                private set_pending_status: (pending: boolean) => void,
        ) {
                super(tui, theme, keybindings);
        }

        private reset_confirmation(): void {
                this.esc_pending = false;

                if (this.esc_timer) {
                        clearTimeout(this.esc_timer);
                        this.esc_timer = undefined;
                }

                this.set_pending_status(false);
        }

        handleInput(data: string): void {
                if (matchesKey(data, "escape")) {
                        if (this.esc_pending) {
                                this.reset_confirmation();
                                super.handleInput(data);
                                return;
                        }

                        this.esc_pending = true;
                        this.set_pending_status(true);

                        this.esc_timer = setTimeout(() => {
                                this.reset_confirmation();
                        }, TIMEOUT);

                        return;
                }

                // any other keypress that isnt escape cancels confirmation
                if (this.esc_pending) {
                        this.reset_confirmation();
                }

                super.handleInput(data);
        }
}

export default function (pi: ExtensionAPI) {
        pi.on("session_start", (_event, ctx) => {
                ctx.ui.setEditorComponent(
                        (tui, theme, keybindings) =>
                                new EscConfirmEditor(
                                        tui,
                                        theme,
                                        keybindings,
                                        (pending) => {
                                                ctx.ui.setStatus(
                                                        "esc-confirm",
                                                        pending
                                                                ? "Press Esc again to cancel"
                                                                : undefined,
                                                );
                                        },
                                ),
                );
        });
}
