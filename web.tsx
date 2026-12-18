// The public address on the page: its kind's title and icon, and its Settings part (the host names, each removable,
// and a field adding one). It has no view of its own: a press opens its Settings.

import { Button, IconButton, Input, Stack, Text } from "@earendil-works/elanor-react";
import { defineFacet, Translations } from "@earendil-works/p4/v1";
import {
	CloseIcon,
	ErrorLine,
	PublicIcon,
	type ThingSettingsProps,
	thingPage,
	useAction,
	useMessages,
} from "@earendil-works/p4/v1/web";
import { useState } from "react";
import { hostOf, PublicAddressKind } from "./contract.ts";
import { messages } from "./messages.ts";

export default defineFacet((_host, self) => {
	thingPage(self, PublicAddressKind, {
		title: messages.message("kindTitle"),
		icon: PublicIcon,
		views: [],
		configuration: true,
		settings: { component: PublicAddressSettings, read: SETTINGS_READ },
	});
	self.contribute(Translations, messages.translations);
});

/** What the Settings part reads. */
const SETTINGS_READ = ["hosts", "others"] as const;

/**
 * The host names, each with its remove button, and a field adding one, for a manager, then the host names other
 * plugins allow (else that no other name is answered); nothing without Manage (the Settings face shows its own rows). The page's own host name can't be removed here: that would cut this page off.
 */
function PublicAddressSettings({ held, readOnly }: ThingSettingsProps<typeof PublicAddressKind, typeof SETTINGS_READ>) {
	const { hosts, others } = held.data;
	const manage = readOnly ? undefined : held.can.manage;
	const action = useAction(held);
	const { t } = useMessages(messages);
	const [draft, setDraft] = useState("");
	const [problem, setProblem] = useState<string>();
	const here = window.location.host.toLowerCase();
	const write = async (next: readonly string[]) => {
		if (manage === undefined) return false;
		const result = await action.run((ctx) => manage.setHosts([...next], ctx));
		return result.kind === "done";
	};
	const add = async () => {
		const host = hostOf(draft);
		if (host === undefined) return setProblem(t("notHost"));
		if (hosts.includes(host)) return setProblem(t("already"));
		setProblem(undefined);
		if (await write([...hosts, host])) setDraft("");
	};
	return (
		<Stack gap="small" data-public-address="">
			<Text>{t("help")}</Text>
			{hosts.length === 0 ? <Text>{t("none")}</Text> : null}
			{hosts.map((host) => (
				<Stack key={host} direction="row" align="center" gap="small" data-public-address-host={host}>
					<Text>
						{host}
						{host === here ? ` · ${t("current")}` : ""}
					</Text>
					{manage === undefined ? null : (
						<IconButton
							aria-label={t("remove", host)}
							title={host === here ? t("currentKept") : undefined}
							disabled={host === here || action.pending}
							onClick={() => void write(hosts.filter((each) => each !== host))}
						>
							<CloseIcon />
						</IconButton>
					)}
				</Stack>
			))}
			{manage === undefined ? null : (
				<Stack direction="row" align="center" gap="small">
					<Input
						aria-label={t("newHost")}
						placeholder="p4.example.com"
						value={draft}
						onChange={(event) => {
							setDraft(event.currentTarget.value);
							setProblem(undefined);
						}}
						onKeyDown={(event) => {
							if (event.key === "Enter") void add();
						}}
					/>
					<Button disabled={draft.trim() === "" || action.pending} onClick={() => void add()}>
						{t("add")}
					</Button>
				</Stack>
			)}
			<ErrorLine text={problem ?? action.error} />
			<Text>{others.length === 0 ? t("onlyLocal") : t("others", others.join(", "))}</Text>
		</Stack>
	);
}
