// The public address on the page: its kind's title and icon, and its Settings part, drawn in Pi's settings rows (a
// row per host name with its remove button, a field adding one, muted notes). It has no view of its own: a press opens
// its Settings.

import { IconButton, Stack } from "@earendil-works/elanor-react";
import { defineFacet, Translations } from "@earendil-works/p4/v1";
import {
	AddIcon,
	CloseIcon,
	ConfirmPopover,
	ConfirmSheet,
	ErrorLine,
	InputRow,
	PublicIcon,
	RowHeading,
	RowList,
	RowNote,
	type ThingSettingsProps,
	thingPage,
	useAction,
	useMessages,
	ValueRow,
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
 * What the host names do, then a row per host name (pressed, it opens a sheet changing it; its ✕ asks before removing
 * it) and a row adding one, for a manager, then the host names other plugins allow (else that no other name is
 * answered); nothing without Manage (the Settings face shows its own rows). Changing or removing the page's own host
 * name warns that this page stops working.
 */
function PublicAddressSettings({ held, readOnly }: ThingSettingsProps<typeof PublicAddressKind, typeof SETTINGS_READ>) {
	const { hosts, others } = held.data;
	const manage = readOnly ? undefined : held.can.manage;
	const action = useAction(held);
	const { t } = useMessages(messages);
	const [draft, setDraft] = useState("");
	const [problem, setProblem] = useState<string>();
	// The host name being changed in the sheet, and what is typed there.
	const [editing, setEditing] = useState<string>();
	const [edited, setEdited] = useState("");
	const here = window.location.host.toLowerCase();
	const add = async () => {
		if (manage === undefined || draft.trim() === "") return;
		const host = hostOf(draft);
		if (host === undefined) return setProblem(t("notHost"));
		if (hosts.includes(host)) return setProblem(t("already"));
		setProblem(undefined);
		const result = await action.run((ctx) => manage.setHosts([...hosts, host], ctx));
		if (result.kind === "done") setDraft("");
	};
	return (
		<Stack align="stretch" gap="small" data-public-address="">
			<RowNote>{t("help")}</RowNote>
			<RowHeading>{t("hosts")}</RowHeading>
			{hosts.length === 0 ? <RowNote>{t("none")}</RowNote> : null}
			<RowList>
				{hosts.map((host) => (
					<ValueRow
						key={host}
						data={{ "data-public-address-host": host }}
						Icon={PublicIcon}
						label={host}
						value={host === here ? t("current") : undefined}
						onChoose={
							manage === undefined
								? undefined
								: () => {
										setEditing(host);
										setEdited(host);
									}
						}
						control={
							manage === undefined ? undefined : (
								<ConfirmPopover
									data={{ "data-public-address-remove": host }}
									trigger={
										<IconButton aria-label={t("remove", host)}>
											<CloseIcon />
										</IconButton>
									}
									title={t("removeTitle", host)}
									text={host === here ? t("removeHere") : t("removeText")}
									act={t("removeAct")}
									onConfirm={async (ctx) => {
										await manage.setHosts(
											hosts.filter((each) => each !== host),
											ctx,
										);
									}}
								/>
							)
						}
					/>
				))}
				{manage === undefined ? null : (
					<InputRow
						data={{ "data-public-address-new": "" }}
						label={t("add")}
						placeholder="p4.example.com"
						value={draft}
						onChange={(value) => {
							setDraft(value);
							setProblem(undefined);
						}}
						onSubmit={() => void add()}
						end={
							<IconButton
								aria-label={t("add")}
								disabled={draft.trim() === "" || action.pending}
								onClick={() => void add()}
							>
								<AddIcon />
							</IconButton>
						}
					/>
				)}
			</RowList>
			<ErrorLine text={problem ?? action.error} />
			<RowNote>{others.length === 0 ? t("onlyLocal") : t("others", others.join(", "))}</RowNote>
			{manage === undefined || editing === undefined ? null : (
				<ConfirmSheet
					data={{ "data-public-address-edit": editing }}
					title={t("editTitle")}
					text={editing === here ? t("editHere") : t("editText")}
					act={t("save")}
					danger={editing === here}
					onClose={() => setEditing(undefined)}
					onConfirm={async (ctx) => {
						const host = hostOf(edited);
						if (host === undefined) throw new Error(t("notHost"));
						if (host === editing) return;
						if (hosts.includes(host)) throw new Error(t("already"));
						await manage.setHosts(
							hosts.map((each) => (each === editing ? host : each)),
							ctx,
						);
					}}
				>
					<RowList>
						<InputRow
							data={{ "data-public-address-edited": "" }}
							label={t("hostName")}
							placeholder="p4.example.com"
							value={edited}
							onChange={setEdited}
							autoFocus
						/>
					</RowList>
				</ConfirmSheet>
			)}
		</Stack>
	);
}
