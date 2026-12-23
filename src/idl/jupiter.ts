export type Jupiter = {
	version: "0.1.0";
	name: "jupiter";
	instructions: [
		{
			name: "claim";
			accounts: [
				{
					name: "wallet";
					isMut: true;
					isSigner: false;
				},
				{
					name: "programAuthority";
					isMut: true;
					isSigner: false;
				},
				{
					name: "systemProgram";
					isMut: false;
					isSigner: false;
				},
			];
			args: [
				{
					name: "id";
					type: "u8";
				},
			];
			returns: "u64";
		},
		{
			name: "claimToken";
			accounts: [
				{
					name: "payer";
					isMut: true;
					isSigner: true;
				},
				{
					name: "wallet";
					isMut: false;
					isSigner: false;
				},
				{
					name: "programAuthority";
					isMut: false;
					isSigner: false;
				},
				{
					name: "programTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "destinationTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "mint";
					isMut: false;
					isSigner: false;
				},
				{
					name: "tokenProgram";
					isMut: false;
					isSigner: false;
				},
				{
					name: "associatedTokenProgram";
					isMut: false;
					isSigner: false;
				},
				{
					name: "systemProgram";
					isMut: false;
					isSigner: false;
				},
			];
			args: [
				{
					name: "id";
					type: "u8";
				},
			];
			returns: "u64";
		},
		{
			name: "closeToken";
			accounts: [
				{
					name: "operator";
					isMut: false;
					isSigner: true;
				},
				{
					name: "wallet";
					isMut: true;
					isSigner: false;
				},
				{
					name: "programAuthority";
					isMut: false;
					isSigner: false;
				},
				{
					name: "programTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "mint";
					isMut: true;
					isSigner: false;
				},
				{
					name: "tokenProgram";
					isMut: false;
					isSigner: false;
				},
			];
			args: [
				{
					name: "id";
					type: "u8";
				},
				{
					name: "burnAll";
					type: "bool";
				},
			];
		},
		{
			name: "withdrawTokenAccountExcessLamports";
			accounts: [
				{
					name: "operator";
					isMut: false;
					isSigner: true;
				},
				{
					name: "wallet";
					isMut: true;
					isSigner: false;
				},
				{
					name: "programAuthority";
					isMut: false;
					isSigner: false;
				},
				{
					name: "tokenProgram";
					isMut: false;
					isSigner: false;
				},
			];
			args: [
				{
					name: "id";
					type: "u8";
				},
			];
		},
		{
			name: "createIdempotentAssociatedTokenAccount";
			accounts: [
				{
					name: "payer";
					isMut: true;
					isSigner: true;
				},
				{
					name: "associatedTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "owner";
					isMut: false;
					isSigner: true;
				},
				{
					name: "mint";
					isMut: false;
					isSigner: false;
				},
				{
					name: "associatedTokenProgram";
					isMut: false;
					isSigner: false;
				},
				{
					name: "systemProgram";
					isMut: false;
					isSigner: false;
				},
				{
					name: "tokenProgram";
					isMut: false;
					isSigner: false;
				},
				{
					name: "closeAuthority";
					isMut: false;
					isSigner: false;
				},
			];
			args: [];
		},
		{
			name: "createTokenLedger";
			accounts: [
				{
					name: "tokenLedger";
					isMut: true;
					isSigner: true;
				},
				{
					name: "payer";
					isMut: true;
					isSigner: true;
				},
				{
					name: "systemProgram";
					isMut: false;
					isSigner: false;
				},
			];
			args: [];
		},
		{
			name: "createTokenAccount";
			accounts: [
				{
					name: "tokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "user";
					isMut: true;
					isSigner: true;
				},
				{
					name: "mint";
					isMut: false;
					isSigner: false;
				},
				{
					name: "tokenProgram";
					isMut: false;
					isSigner: false;
				},
				{
					name: "systemProgram";
					isMut: false;
					isSigner: false;
				},
			];
			args: [
				{
					name: "bump";
					type: "u8";
				},
			];
		},
		{
			name: "closeWsolTokenAccount";
			accounts: [
				{
					name: "tokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "user";
					isMut: true;
					isSigner: true;
				},
				{
					name: "tokenProgram";
					isMut: false;
					isSigner: false;
				},
				{
					name: "systemProgram";
					isMut: false;
					isSigner: false;
				},
			];
			args: [];
		},
		{
			name: "exactOutRoute";
			accounts: [
				{
					name: "tokenProgram";
					isMut: false;
					isSigner: false;
				},
				{
					name: "userTransferAuthority";
					isMut: false;
					isSigner: true;
				},
				{
					name: "userSourceTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "userDestinationTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "destinationTokenAccount";
					isMut: true;
					isSigner: false;
					isOptional: true;
				},
				{
					name: "sourceMint";
					isMut: false;
					isSigner: false;
				},
				{
					name: "destinationMint";
					isMut: false;
					isSigner: false;
				},
				{
					name: "platformFeeAccount";
					isMut: true;
					isSigner: false;
					isOptional: true;
				},
				{
					name: "token2022Program";
					isMut: false;
					isSigner: false;
					isOptional: true;
				},
				{
					name: "eventAuthority";
					isMut: false;
					isSigner: false;
				},
				{
					name: "program";
					isMut: false;
					isSigner: false;
				},
			];
			args: [
				{
					name: "routePlan";
					type: {
						vec: {
							defined: "RoutePlanStep";
						};
					};
				},
				{
					name: "outAmount";
					type: "u64";
				},
				{
					name: "quotedInAmount";
					type: "u64";
				},
				{
					name: "slippageBps";
					type: "u16";
				},
				{
					name: "platformFeeBps";
					type: "u8";
				},
			];
			returns: "u64";
		},
		{
			name: "route";
			docs: [
				"route_plan Topologically sorted trade DAG",
			];
			accounts: [
				{
					name: "tokenProgram";
					isMut: false;
					isSigner: false;
				},
				{
					name: "userTransferAuthority";
					isMut: false;
					isSigner: true;
				},
				{
					name: "userSourceTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "userDestinationTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "destinationTokenAccount";
					isMut: true;
					isSigner: false;
					isOptional: true;
				},
				{
					name: "destinationMint";
					isMut: false;
					isSigner: false;
				},
				{
					name: "platformFeeAccount";
					isMut: true;
					isSigner: false;
					isOptional: true;
				},
				{
					name: "eventAuthority";
					isMut: false;
					isSigner: false;
				},
				{
					name: "program";
					isMut: false;
					isSigner: false;
				},
			];
			args: [
				{
					name: "routePlan";
					type: {
						vec: {
							defined: "RoutePlanStep";
						};
					};
				},
				{
					name: "inAmount";
					type: "u64";
				},
				{
					name: "quotedOutAmount";
					type: "u64";
				},
				{
					name: "slippageBps";
					type: "u16";
				},
				{
					name: "platformFeeBps";
					type: "u8";
				},
			];
			returns: "u64";
		},
		{
			name: "routeWithTokenLedger";
			accounts: [
				{
					name: "tokenProgram";
					isMut: false;
					isSigner: false;
				},
				{
					name: "userTransferAuthority";
					isMut: false;
					isSigner: true;
				},
				{
					name: "userSourceTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "userDestinationTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "destinationTokenAccount";
					isMut: true;
					isSigner: false;
					isOptional: true;
				},
				{
					name: "destinationMint";
					isMut: false;
					isSigner: false;
				},
				{
					name: "platformFeeAccount";
					isMut: true;
					isSigner: false;
					isOptional: true;
				},
				{
					name: "tokenLedger";
					isMut: false;
					isSigner: false;
				},
				{
					name: "eventAuthority";
					isMut: false;
					isSigner: false;
				},
				{
					name: "program";
					isMut: false;
					isSigner: false;
				},
			];
			args: [
				{
					name: "routePlan";
					type: {
						vec: {
							defined: "RoutePlanStep";
						};
					};
				},
				{
					name: "quotedOutAmount";
					type: "u64";
				},
				{
					name: "slippageBps";
					type: "u16";
				},
				{
					name: "platformFeeBps";
					type: "u8";
				},
			];
			returns: "u64";
		},
		{
			name: "setTokenLedger";
			accounts: [
				{
					name: "tokenLedger";
					isMut: true;
					isSigner: false;
				},
				{
					name: "tokenAccount";
					isMut: false;
					isSigner: false;
				},
			];
			args: [];
		},
		{
			name: "sharedAccountsExactOutRoute";
			docs: [
				"Route by using program owned token accounts and open orders accounts.",
			];
			accounts: [
				{
					name: "tokenProgram";
					isMut: false;
					isSigner: false;
				},
				{
					name: "programAuthority";
					isMut: false;
					isSigner: false;
				},
				{
					name: "userTransferAuthority";
					isMut: false;
					isSigner: true;
				},
				{
					name: "sourceTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "programSourceTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "programDestinationTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "destinationTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "sourceMint";
					isMut: false;
					isSigner: false;
				},
				{
					name: "destinationMint";
					isMut: false;
					isSigner: false;
				},
				{
					name: "platformFeeAccount";
					isMut: true;
					isSigner: false;
					isOptional: true;
				},
				{
					name: "token2022Program";
					isMut: false;
					isSigner: false;
					isOptional: true;
				},
				{
					name: "eventAuthority";
					isMut: false;
					isSigner: false;
				},
				{
					name: "program";
					isMut: false;
					isSigner: false;
				},
			];
			args: [
				{
					name: "id";
					type: "u8";
				},
				{
					name: "routePlan";
					type: {
						vec: {
							defined: "RoutePlanStep";
						};
					};
				},
				{
					name: "outAmount";
					type: "u64";
				},
				{
					name: "quotedInAmount";
					type: "u64";
				},
				{
					name: "slippageBps";
					type: "u16";
				},
				{
					name: "platformFeeBps";
					type: "u8";
				},
			];
			returns: "u64";
		},
		{
			name: "sharedAccountsRoute";
			docs: [
				"Route by using program owned token accounts and open orders accounts.",
			];
			accounts: [
				{
					name: "tokenProgram";
					isMut: false;
					isSigner: false;
				},
				{
					name: "programAuthority";
					isMut: false;
					isSigner: false;
				},
				{
					name: "userTransferAuthority";
					isMut: false;
					isSigner: true;
				},
				{
					name: "sourceTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "programSourceTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "programDestinationTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "destinationTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "sourceMint";
					isMut: false;
					isSigner: false;
				},
				{
					name: "destinationMint";
					isMut: false;
					isSigner: false;
				},
				{
					name: "platformFeeAccount";
					isMut: true;
					isSigner: false;
					isOptional: true;
				},
				{
					name: "token2022Program";
					isMut: false;
					isSigner: false;
					isOptional: true;
				},
				{
					name: "eventAuthority";
					isMut: false;
					isSigner: false;
				},
				{
					name: "program";
					isMut: false;
					isSigner: false;
				},
			];
			args: [
				{
					name: "id";
					type: "u8";
				},
				{
					name: "routePlan";
					type: {
						vec: {
							defined: "RoutePlanStep";
						};
					};
				},
				{
					name: "inAmount";
					type: "u64";
				},
				{
					name: "quotedOutAmount";
					type: "u64";
				},
				{
					name: "slippageBps";
					type: "u16";
				},
				{
					name: "platformFeeBps";
					type: "u8";
				},
			];
			returns: "u64";
		},
		{
			name: "sharedAccountsRouteWithTokenLedger";
			accounts: [
				{
					name: "tokenProgram";
					isMut: false;
					isSigner: false;
				},
				{
					name: "programAuthority";
					isMut: false;
					isSigner: false;
				},
				{
					name: "userTransferAuthority";
					isMut: false;
					isSigner: true;
				},
				{
					name: "sourceTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "programSourceTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "programDestinationTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "destinationTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "sourceMint";
					isMut: false;
					isSigner: false;
				},
				{
					name: "destinationMint";
					isMut: false;
					isSigner: false;
				},
				{
					name: "platformFeeAccount";
					isMut: true;
					isSigner: false;
					isOptional: true;
				},
				{
					name: "token2022Program";
					isMut: false;
					isSigner: false;
					isOptional: true;
				},
				{
					name: "tokenLedger";
					isMut: false;
					isSigner: false;
				},
				{
					name: "eventAuthority";
					isMut: false;
					isSigner: false;
				},
				{
					name: "program";
					isMut: false;
					isSigner: false;
				},
			];
			args: [
				{
					name: "id";
					type: "u8";
				},
				{
					name: "routePlan";
					type: {
						vec: {
							defined: "RoutePlanStep";
						};
					};
				},
				{
					name: "quotedOutAmount";
					type: "u64";
				},
				{
					name: "slippageBps";
					type: "u16";
				},
				{
					name: "platformFeeBps";
					type: "u8";
				},
			];
			returns: "u64";
		},
		{
			name: "exactOutRouteV2";
			accounts: [
				{
					name: "userTransferAuthority";
					isMut: false;
					isSigner: true;
				},
				{
					name: "userSourceTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "userDestinationTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "sourceMint";
					isMut: false;
					isSigner: false;
				},
				{
					name: "destinationMint";
					isMut: false;
					isSigner: false;
				},
				{
					name: "sourceTokenProgram";
					isMut: false;
					isSigner: false;
				},
				{
					name: "destinationTokenProgram";
					isMut: false;
					isSigner: false;
				},
				{
					name: "destinationTokenAccount";
					isMut: true;
					isSigner: false;
					isOptional: true;
				},
				{
					name: "eventAuthority";
					isMut: false;
					isSigner: false;
				},
				{
					name: "program";
					isMut: false;
					isSigner: false;
				},
			];
			args: [
				{
					name: "outAmount";
					type: "u64";
				},
				{
					name: "quotedInAmount";
					type: "u64";
				},
				{
					name: "slippageBps";
					type: "u16";
				},
				{
					name: "platformFeeBps";
					type: "u16";
				},
				{
					name: "positiveSlippageBps";
					type: "u16";
				},
				{
					name: "routePlan";
					type: {
						vec: {
							defined: "RoutePlanStepV2";
						};
					};
				},
			];
			returns: "u64";
		},
		{
			name: "routeV2";
			accounts: [
				{
					name: "userTransferAuthority";
					isMut: false;
					isSigner: true;
				},
				{
					name: "userSourceTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "userDestinationTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "sourceMint";
					isMut: false;
					isSigner: false;
				},
				{
					name: "destinationMint";
					isMut: false;
					isSigner: false;
				},
				{
					name: "sourceTokenProgram";
					isMut: false;
					isSigner: false;
				},
				{
					name: "destinationTokenProgram";
					isMut: false;
					isSigner: false;
				},
				{
					name: "destinationTokenAccount";
					isMut: true;
					isSigner: false;
					isOptional: true;
				},
				{
					name: "eventAuthority";
					isMut: false;
					isSigner: false;
				},
				{
					name: "program";
					isMut: false;
					isSigner: false;
				},
			];
			args: [
				{
					name: "inAmount";
					type: "u64";
				},
				{
					name: "quotedOutAmount";
					type: "u64";
				},
				{
					name: "slippageBps";
					type: "u16";
				},
				{
					name: "platformFeeBps";
					type: "u16";
				},
				{
					name: "positiveSlippageBps";
					type: "u16";
				},
				{
					name: "routePlan";
					type: {
						vec: {
							defined: "RoutePlanStepV2";
						};
					};
				},
			];
			returns: "u64";
		},
		{
			name: "sharedAccountsExactOutRouteV2";
			accounts: [
				{
					name: "programAuthority";
					isMut: false;
					isSigner: false;
				},
				{
					name: "userTransferAuthority";
					isMut: false;
					isSigner: true;
				},
				{
					name: "sourceTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "programSourceTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "programDestinationTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "destinationTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "sourceMint";
					isMut: false;
					isSigner: false;
				},
				{
					name: "destinationMint";
					isMut: false;
					isSigner: false;
				},
				{
					name: "sourceTokenProgram";
					isMut: false;
					isSigner: false;
				},
				{
					name: "destinationTokenProgram";
					isMut: false;
					isSigner: false;
				},
				{
					name: "eventAuthority";
					isMut: false;
					isSigner: false;
				},
				{
					name: "program";
					isMut: false;
					isSigner: false;
				},
			];
			args: [
				{
					name: "id";
					type: "u8";
				},
				{
					name: "outAmount";
					type: "u64";
				},
				{
					name: "quotedInAmount";
					type: "u64";
				},
				{
					name: "slippageBps";
					type: "u16";
				},
				{
					name: "platformFeeBps";
					type: "u16";
				},
				{
					name: "positiveSlippageBps";
					type: "u16";
				},
				{
					name: "routePlan";
					type: {
						vec: {
							defined: "RoutePlanStepV2";
						};
					};
				},
			];
			returns: "u64";
		},
		{
			name: "sharedAccountsRouteV2";
			accounts: [
				{
					name: "programAuthority";
					isMut: false;
					isSigner: false;
				},
				{
					name: "userTransferAuthority";
					isMut: false;
					isSigner: true;
				},
				{
					name: "sourceTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "programSourceTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "programDestinationTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "destinationTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "sourceMint";
					isMut: false;
					isSigner: false;
				},
				{
					name: "destinationMint";
					isMut: false;
					isSigner: false;
				},
				{
					name: "sourceTokenProgram";
					isMut: false;
					isSigner: false;
				},
				{
					name: "destinationTokenProgram";
					isMut: false;
					isSigner: false;
				},
				{
					name: "eventAuthority";
					isMut: false;
					isSigner: false;
				},
				{
					name: "program";
					isMut: false;
					isSigner: false;
				},
			];
			args: [
				{
					name: "id";
					type: "u8";
				},
				{
					name: "inAmount";
					type: "u64";
				},
				{
					name: "quotedOutAmount";
					type: "u64";
				},
				{
					name: "slippageBps";
					type: "u16";
				},
				{
					name: "platformFeeBps";
					type: "u16";
				},
				{
					name: "positiveSlippageBps";
					type: "u16";
				},
				{
					name: "routePlan";
					type: {
						vec: {
							defined: "RoutePlanStepV2";
						};
					};
				},
			];
			returns: "u64";
		},
		{
			name: "routeWithAttestation";
			accounts: [
				{
					name: "userTransferAuthority";
					isMut: false;
					isSigner: true;
				},
				{
					name: "userSourceTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "userDestinationTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "sourceMint";
					isMut: false;
					isSigner: false;
				},
				{
					name: "destinationMint";
					isMut: false;
					isSigner: false;
				},
				{
					name: "sourceTokenProgram";
					isMut: false;
					isSigner: false;
				},
				{
					name: "destinationTokenProgram";
					isMut: false;
					isSigner: false;
				},
				{
					name: "destinationTokenAccount";
					isMut: true;
					isSigner: false;
					isOptional: true;
				},
				{
					name: "eventAuthority";
					isMut: false;
					isSigner: false;
				},
				{
					name: "program";
					isMut: false;
					isSigner: false;
				},
			];
			args: [
				{
					name: "inAmount";
					type: "u64";
				},
				{
					name: "quotedOutAmount";
					type: "u64";
				},
				{
					name: "slippageBps";
					type: "u16";
				},
				{
					name: "platformFeeBps";
					type: "u16";
				},
				{
					name: "positiveSlippageBps";
					type: "u16";
				},
				{
					name: "routePlan";
					type: {
						vec: {
							defined: "RoutePlanStepV2";
						};
					};
				},
				{
					name: "attestation";
					type: {
						array: [
							"u8",
							74,
						];
					};
				},
			];
			returns: "u64";
		},
		{
			name: "sharedAccountsRouteWithAttestation";
			accounts: [
				{
					name: "programAuthority";
					isMut: false;
					isSigner: false;
				},
				{
					name: "userTransferAuthority";
					isMut: false;
					isSigner: true;
				},
				{
					name: "sourceTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "programSourceTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "programDestinationTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "destinationTokenAccount";
					isMut: true;
					isSigner: false;
				},
				{
					name: "sourceMint";
					isMut: false;
					isSigner: false;
				},
				{
					name: "destinationMint";
					isMut: false;
					isSigner: false;
				},
				{
					name: "sourceTokenProgram";
					isMut: false;
					isSigner: false;
				},
				{
					name: "destinationTokenProgram";
					isMut: false;
					isSigner: false;
				},
				{
					name: "eventAuthority";
					isMut: false;
					isSigner: false;
				},
				{
					name: "program";
					isMut: false;
					isSigner: false;
				},
			];
			args: [
				{
					name: "id";
					type: "u8";
				},
				{
					name: "inAmount";
					type: "u64";
				},
				{
					name: "quotedOutAmount";
					type: "u64";
				},
				{
					name: "slippageBps";
					type: "u16";
				},
				{
					name: "platformFeeBps";
					type: "u16";
				},
				{
					name: "positiveSlippageBps";
					type: "u16";
				},
				{
					name: "routePlan";
					type: {
						vec: {
							defined: "RoutePlanStepV2";
						};
					};
				},
				{
					name: "attestation";
					type: {
						array: [
							"u8",
							74,
						];
					};
				},
			];
			returns: "u64";
		},
	];
	accounts: [
		{
			name: "TokenLedger";
			type: {
				kind: "struct";
				fields: [
					{
						name: "tokenAccount";
						type: "publicKey";
					},
					{
						name: "amount";
						type: "u64";
					},
				];
			};
		},
	];
	types: [
		{
			name: "FeeEvent";
			type: {
				kind: "struct";
				fields: [
					{
						name: "account";
						type: "publicKey";
					},
					{
						name: "mint";
						type: "publicKey";
					},
					{
						name: "amount";
						type: "u64";
					},
				];
			};
		},
		{
			name: "RemainingAccountsInfo";
			type: {
				kind: "struct";
				fields: [
					{
						name: "slices";
						type: {
							vec: {
								defined: "RemainingAccountsSlice";
							};
						};
					},
				];
			};
		},
		{
			name: "RemainingAccountsSlice";
			type: {
				kind: "struct";
				fields: [
					{
						name: "accountsType";
						type: "u8";
					},
					{
						name: "length";
						type: "u8";
					},
				];
			};
		},
		{
			name: "AccountsType";
			type: {
				kind: "enum";
				variants: [
					{ name: "TransferHookA" },
					{ name: "TransferHookB" },
					{ name: "TransferHookReward" },
					{ name: "TransferHookInput" },
					{ name: "TransferHookIntermediate" },
					{ name: "TransferHookOutput" },
					{ name: "SupplementalTickArrays" },
					{ name: "SupplementalTickArraysOne" },
					{ name: "SupplementalTickArraysTwo" },
				];
			};
		},
		{
			name: "DefiTunaAccountsType";
			type: {
				kind: "enum";
				variants: [
					{ name: "TransferHookA" },
					{ name: "TransferHookB" },
					{ name: "TransferHookInput" },
					{ name: "TransferHookIntermediate" },
					{ name: "TransferHookOutput" },
					{ name: "SupplementalTickArrays" },
					{ name: "SupplementalTickArraysOne" },
					{ name: "SupplementalTickArraysTwo" },
				];
			};
		},
		{
			name: "RoutePlanStep";
			type: {
				kind: "struct";
				fields: [
					{
						name: "swap";
						type: {
							defined: "Swap";
						};
					},
					{
						name: "percent";
						type: "u8";
					},
					{
						name: "inputIndex";
						type: "u8";
					},
					{
						name: "outputIndex";
						type: "u8";
					},
				];
			};
		},
		{
			name: "RoutePlanStepV2";
			type: {
				kind: "struct";
				fields: [
					{
						name: "swap";
						type: {
							defined: "Swap";
						};
					},
					{
						name: "bps";
						type: "u16";
					},
					{
						name: "inputIndex";
						type: "u8";
					},
					{
						name: "outputIndex";
						type: "u8";
					},
				];
			};
		},
		{
			name: "Side";
			type: {
				kind: "enum";
				variants: [
					{ name: "Bid" },
					{ name: "Ask" },
				];
			};
		},
		{
			name: "BisonFiPredictSide";
			type: {
				kind: "enum";
				variants: [
					{ name: "Yes" },
					{ name: "No" },
				];
			};
		},
		{
			name: "Swap";
			type: {
				kind: "enum";
				variants: [
					{ name: "Saber" },
					{ name: "SaberAddDecimalsDeposit" },
					{ name: "SaberAddDecimalsWithdraw" },
					{ name: "TokenSwap" },
					{ name: "Sencha" },
					{ name: "Step" },
					{ name: "Cropper" },
					{ name: "Raydium" },
					{
						name: "Crema";
						fields: [
							{
								name: "aToB";
								type: "bool";
							},
						];
					},
					{ name: "Lifinity" },
					{ name: "Mercurial" },
					{ name: "Cykura" },
					{
						name: "Serum";
						fields: [
							{
								name: "side";
								type: {
									defined: "Side";
								};
							},
						];
					},
					{ name: "MarinadeDeposit" },
					{ name: "MarinadeUnstake" },
					{
						name: "Aldrin";
						fields: [
							{
								name: "side";
								type: {
									defined: "Side";
								};
							},
						];
					},
					{
						name: "AldrinV2";
						fields: [
							{
								name: "side";
								type: {
									defined: "Side";
								};
							},
						];
					},
					{
						name: "Whirlpool";
						fields: [
							{
								name: "aToB";
								type: "bool";
							},
						];
					},
					{
						name: "Invariant";
						fields: [
							{
								name: "xToY";
								type: "bool";
							},
						];
					},
					{ name: "Meteora" },
					{ name: "GooseFX" },
					{
						name: "DeltaFi";
						fields: [
							{
								name: "stable";
								type: "bool";
							},
						];
					},
					{ name: "Balansol" },
					{
						name: "MarcoPolo";
						fields: [
							{
								name: "xToY";
								type: "bool";
							},
						];
					},
					{
						name: "Dradex";
						fields: [
							{
								name: "side";
								type: {
									defined: "Side";
								};
							},
						];
					},
					{ name: "LifinityV2" },
					{ name: "RaydiumClmm" },
					{
						name: "Openbook";
						fields: [
							{
								name: "side";
								type: {
									defined: "Side";
								};
							},
						];
					},
					{
						name: "Phoenix";
						fields: [
							{
								name: "side";
								type: {
									defined: "Side";
								};
							},
						];
					},
					{
						name: "Symmetry";
						fields: [
							{
								name: "fromTokenId";
								type: "u64";
							},
							{
								name: "toTokenId";
								type: "u64";
							},
						];
					},
					{ name: "TokenSwapV2" },
					{ name: "HeliumTreasuryManagementRedeemV0" },
					{ name: "StakeDexStakeWrappedSol" },
					{
						name: "StakeDexSwapViaStake";
						fields: [
							{
								name: "bridgeStakeSeed";
								type: "u32";
							},
						];
					},
					{ name: "GooseFXV2" },
					{ name: "Perps" },
					{ name: "PerpsAddLiquidity" },
					{ name: "PerpsRemoveLiquidity" },
					{ name: "MeteoraDlmm" },
					{
						name: "OpenBookV2";
						fields: [
							{
								name: "side";
								type: {
									defined: "Side";
								};
							},
						];
					},
					{ name: "RaydiumClmmV2" },
					{
						name: "StakeDexPrefundWithdrawStakeAndDepositStake";
						fields: [
							{
								name: "bridgeStakeSeed";
								type: "u32";
							},
						];
					},
					{
						name: "Clone";
						fields: [
							{
								name: "poolIndex";
								type: "u8";
							},
							{
								name: "quantityIsInput";
								type: "bool";
							},
							{
								name: "quantityIsCollateral";
								type: "bool";
							},
						];
					},
					{
						name: "SanctumS";
						fields: [
							{
								name: "srcLstValueCalcAccs";
								type: "u8";
							},
							{
								name: "dstLstValueCalcAccs";
								type: "u8";
							},
							{
								name: "srcLstIndex";
								type: "u32";
							},
							{
								name: "dstLstIndex";
								type: "u32";
							},
						];
					},
					{
						name: "SanctumSAddLiquidity";
						fields: [
							{
								name: "lstValueCalcAccs";
								type: "u8";
							},
							{
								name: "lstIndex";
								type: "u32";
							},
						];
					},
					{
						name: "SanctumSRemoveLiquidity";
						fields: [
							{
								name: "lstValueCalcAccs";
								type: "u8";
							},
							{
								name: "lstIndex";
								type: "u32";
							},
						];
					},
					{ name: "RaydiumCP" },
					{
						name: "WhirlpoolSwapV2";
						fields: [
							{
								name: "aToB";
								type: "bool";
							},
							{
								name: "remainingAccountsInfo";
								type: {
									option: {
										defined: "RemainingAccountsInfo";
									};
								};
							},
						];
					},
					{ name: "OneIntro" },
					{ name: "PumpWrappedBuy" },
					{ name: "PumpWrappedSell" },
					{ name: "PerpsV2" },
					{ name: "PerpsV2AddLiquidity" },
					{ name: "PerpsV2RemoveLiquidity" },
					{ name: "MoonshotWrappedBuy" },
					{ name: "MoonshotWrappedSell" },
					{ name: "StabbleStableSwap" },
					{ name: "StabbleWeightedSwap" },
					{
						name: "Obric";
						fields: [
							{
								name: "xToY";
								type: "bool";
							},
						];
					},
					{ name: "FoxBuyFromEstimatedCost" },
					{
						name: "FoxClaimPartial";
						fields: [
							{
								name: "isY";
								type: "bool";
							},
						];
					},
					{
						name: "SolFi";
						fields: [
							{
								name: "isQuoteToBase";
								type: "bool";
							},
						];
					},
					{ name: "SolayerDelegateNoInit" },
					{ name: "SolayerUndelegateNoInit" },
					{
						name: "TokenMill";
						fields: [
							{
								name: "side";
								type: {
									defined: "Side";
								};
							},
						];
					},
					{ name: "DaosFunBuy" },
					{ name: "DaosFunSell" },
					{ name: "ZeroFi" },
					{ name: "StakeDexWithdrawWrappedSol" },
					{ name: "VirtualsBuy" },
					{ name: "VirtualsSell" },
					{
						name: "Perena";
						fields: [
							{
								name: "inIndex";
								type: "u8";
							},
							{
								name: "outIndex";
								type: "u8";
							},
						];
					},
					{ name: "PumpSwapBuy" },
					{ name: "PumpSwapSell" },
					{ name: "Gamma" },
					{
						name: "MeteoraDlmmSwapV2";
						fields: [
							{
								name: "remainingAccountsInfo";
								type: {
									defined: "RemainingAccountsInfo";
								};
							},
						];
					},
					{ name: "Woofi" },
					{ name: "MeteoraDammV2" },
					{ name: "MeteoraDynamicBondingCurveSwap" },
					{ name: "StabbleStableSwapV2" },
					{ name: "StabbleWeightedSwapV2" },
					{
						name: "RaydiumLaunchlabBuy";
						fields: [
							{
								name: "shareFeeRate";
								type: "u64";
							},
						];
					},
					{
						name: "RaydiumLaunchlabSell";
						fields: [
							{
								name: "shareFeeRate";
								type: "u64";
							},
						];
					},
					{ name: "BoopdotfunWrappedBuy" },
					{ name: "BoopdotfunWrappedSell" },
					{
						name: "Plasma";
						fields: [
							{
								name: "side";
								type: {
									defined: "Side";
								};
							},
						];
					},
					{
						name: "GoonFi";
						fields: [
							{
								name: "isBid";
								type: "bool";
							},
							{
								name: "blacklistBump";
								type: "u8";
							},
						];
					},
					{
						name: "HumidiFi";
						fields: [
							{
								name: "swapId";
								type: "u64";
							},
							{
								name: "isBaseToQuote";
								type: "bool";
							},
						];
					},
					{ name: "MeteoraDynamicBondingCurveSwapWithRemainingAccounts" },
					{
						name: "TesseraV";
						fields: [
							{
								name: "side";
								type: {
									defined: "Side";
								};
							},
						];
					},
					{ name: "PumpWrappedBuyV2" },
					{ name: "PumpWrappedSellV2" },
					{ name: "PumpSwapBuyV2" },
					{ name: "PumpSwapSellV2" },
					{
						name: "Heaven";
						fields: [
							{
								name: "aToB";
								type: "bool";
							},
						];
					},
					{
						name: "SolFiV2";
						fields: [
							{
								name: "isQuoteToBase";
								type: "bool";
							},
						];
					},
					{ name: "Aquifer" },
					{ name: "PumpWrappedBuyV3" },
					{ name: "PumpWrappedSellV3" },
					{ name: "PumpSwapBuyV3" },
					{ name: "PumpSwapSellV3" },
					{ name: "JupiterLendDeposit" },
					{ name: "JupiterLendRedeem" },
					{
						name: "DefiTuna";
						fields: [
							{
								name: "aToB";
								type: "bool";
							},
							{
								name: "remainingAccountsInfo";
								type: {
									option: {
										defined: "RemainingAccountsInfo";
									};
								};
							},
						];
					},
					{
						name: "AlphaQ";
						fields: [
							{
								name: "aToB";
								type: "bool";
							},
						];
					},
					{ name: "RaydiumV2" },
					{
						name: "SarosDlmm";
						fields: [
							{
								name: "swapForY";
								type: "bool";
							},
						];
					},
					{
						name: "Futarchy";
						fields: [
							{
								name: "side";
								type: {
									defined: "Side";
								};
							},
						];
					},
					{ name: "MeteoraDammV2WithRemainingAccounts" },
					{ name: "Obsidian" },
					{
						name: "WhaleStreet";
						fields: [
							{
								name: "side";
								type: {
									defined: "Side";
								};
							},
						];
					},
					{
						name: "DynamicV1";
						fields: [
							{
								name: "candidateSwaps";
								type: {
									vec: {
										defined: "CandidateSwap";
									};
								};
							},
							{
								name: "bestPosition";
								type: {
									option: "u8";
								};
							},
						];
					},
					{ name: "PumpWrappedBuyV4" },
					{ name: "PumpWrappedSellV4" },
					{ name: "CarrotIssue" },
					{ name: "CarrotRedeem" },
					{
						name: "Manifest";
						fields: [
							{
								name: "side";
								type: {
									defined: "Side";
								};
							},
						];
					},
					{
						name: "BisonFi";
						fields: [
							{
								name: "aToB";
								type: "bool";
							},
						];
					},
					{
						name: "HumidiFiV2";
						fields: [
							{
								name: "swapId";
								type: "u64";
							},
							{
								name: "isBaseToQuote";
								type: "bool";
							},
						];
					},
					{
						name: "PerenaStar";
						fields: [
							{
								name: "isMint";
								type: "bool";
							},
						];
					},
					{
						name: "JupiterRfqV2";
						fields: [
							{
								name: "side";
								type: {
									defined: "Side";
								};
							},
							{
								name: "fillData";
								type: "bytes";
							},
						];
					},
					{
						name: "GoonFiV2";
						fields: [
							{
								name: "isBid";
								type: "bool";
							},
						];
					},
					{
						name: "Scorch";
						fields: [
							{
								name: "swapId";
								type: "u128";
							},
						];
					},
					{
						name: "VaultLiquidUnstake";
						fields: [
							{
								name: "lstAmounts";
								type: {
									array: [
										"u64",
										5,
									];
								};
							},
							{
								name: "seed";
								type: "u64";
							},
						];
					},
					{ name: "XOrca" },
					{
						name: "Quantum";
						fields: [
							{
								name: "side";
								type: {
									defined: "Side";
								};
							},
						];
					},
					{
						name: "WhaleStreetV2";
						fields: [
							{
								name: "side";
								type: {
									defined: "Side";
								};
							},
							{
								name: "authAmountIn";
								type: "u64";
							},
							{
								name: "auth";
								type: "u64";
							},
						];
					},
					{
						name: "Riptide";
						fields: [
							{
								name: "amountIsTokenA";
								type: "bool";
							},
						];
					},
					{ name: "RunnerRodeo" },
					{
						name: "TaurusFi";
						fields: [
							{
								name: "isBaseIn";
								type: "bool";
							},
						];
					},
					{ name: "Omnipair" },
					{ name: "MSwap" },
					{
						name: "Hylo";
						fields: [
							{
								name: "swapType";
								type: {
									defined: "HyloSwapType";
								};
							},
						];
					},
					{ name: "VoltrDeposit" },
					{ name: "VoltrWithdraw" },
					{
						name: "SanctumSV2";
						fields: [
							{
								name: "srcLstValueCalcAccs";
								type: "u8";
							},
							{
								name: "dstLstValueCalcAccs";
								type: "u8";
							},
							{
								name: "srcLstIndex";
								type: "u32";
							},
							{
								name: "dstLstIndex";
								type: "u32";
							},
						];
					},
					{
						name: "LemmingsFi";
						fields: [
							{
								name: "isBaseIn";
								type: "bool";
							},
						];
					},
					{ name: "ScaleVmmBuy" },
					{ name: "ScaleVmmSell" },
					{ name: "ScaleAmmBuy" },
					{ name: "ScaleAmmSell" },
					{
						name: "BisonFiV2";
						fields: [
							{
								name: "aToB";
								type: "bool";
							},
						];
					},
					{ name: "Trends" },
					{ name: "HumaDeposit" },
					{ name: "HumaInstantWithdraw" },
					{
						name: "Kipseli";
						fields: [
							{
								name: "isBaseToQuote";
								type: "bool";
							},
						];
					},
					{
						name: "DynamicV2";
						fields: [
							{
								name: "candidateSwaps";
								type: {
									vec: {
										defined: "CandidateSwapWithBps";
									};
								};
							},
							{
								name: "maxSplitQuoteCalls";
								type: "u8";
							},
							{
								name: "maxSplitCandidates";
								type: "u8";
							},
						];
					},
					{ name: "PumpSwapBuyV3WithCashbackClaim" },
					{ name: "PumpSwapSellV3WithCashbackClaim" },
					{ name: "PumpWrappedBuyV4WithCashbackClaim" },
					{ name: "PumpWrappedSellV4WithCashbackClaim" },
					{
						name: "GoonFiV3";
						fields: [
							{
								name: "isBid";
								type: "bool";
							},
						];
					},
					{
						name: "PumpWrappedBuyV5";
						fields: [
							{
								name: "claimCashback";
								type: "bool";
							},
						];
					},
					{
						name: "PumpWrappedSellV5";
						fields: [
							{
								name: "claimCashback";
								type: "bool";
							},
						];
					},
					{ name: "ZeroFiSwapV2" },
					{
						name: "BisonFiPredict";
						fields: [
							{
								name: "side";
								type: {
									defined: "BisonFiPredictSide";
								};
							},
							{
								name: "isBuy";
								type: "bool";
							},
						];
					},
					{ name: "ByrealDynamicV3" },
					{
						name: "Flux";
						fields: [
							{
								name: "swapId";
								type: "u64";
							},
							{
								name: "baseToQuote";
								type: "bool";
							},
						];
					},
					{ name: "VaultLiquidSellLst" },
					{
						name: "VaultLiquidBuyLst";
						fields: [
							{
								name: "lstAmount";
								type: "u64";
							},
						];
					},
					{
						name: "KipseliV2";
						fields: [
							{
								name: "isBaseToQuote";
								type: "bool";
							},
						];
					},
					{
						name: "Deriverse";
						fields: [
							{
								name: "side";
								type: {
									defined: "Side";
								};
							},
							{
								name: "instrId";
								type: "u32";
							},
						];
					},
					{
						name: "Hadron";
						fields: [
							{
								name: "isX";
								type: "bool";
							},
						];
					},
					{ name: "BinaryFi" },
					{
						name: "Metric";
						fields: [
							{
								name: "zeroForOne";
								type: "bool";
							},
						];
					},
					{
						name: "JupiterLendDexSwap";
						fields: [
							{
								name: "swap0to1";
								type: "bool";
							},
						];
					},
					{
						name: "Gatorswap";
						fields: [
							{
								name: "baseToQuote";
								type: "bool";
							},
						];
					},
					{
						name: "Flint";
						fields: [
							{
								name: "isGlobal";
								type: "bool";
							},
							{
								name: "takerBuy";
								type: "bool";
							},
						];
					},
					{
						name: "Denali";
						fields: [
							{
								name: "baseToQuote";
								type: "bool";
							},
						];
					},
					{ name: "PerenaStarV2Deposit" },
					{
						name: "PerenaStarV2WithdrawFromExternal";
						fields: [
							{
								name: "externalLiquiditySource";
								type: "u8";
							},
						];
					},
					{
						name: "SanctumSols";
						fields: [
							{
								name: "swapType";
								type: {
									defined: "SanctumSolsSwapType";
								};
							},
						];
					},
					{
						name: "HyloV2";
						fields: [
							{
								name: "swapType";
								type: {
									defined: "HyloSwapType";
								};
							},
						];
					},
					{ name: "SanctumPamm" },
					{
						name: "Archer";
						fields: [
							{
								name: "side";
								type: {
									defined: "Side";
								};
							},
						];
					},
					{ name: "TrenchWrappedBuy" },
					{ name: "TrenchWrappedSell" },
					{
						name: "BisonFiMarketBacked";
						fields: [
							{
								name: "aToB";
								type: "bool";
							},
						];
					},
					{
						name: "TesseraVV2";
						fields: [
							{
								name: "side";
								type: {
									defined: "Side";
								};
							},
						];
					},
					{ name: "Stableswap" },
					{ name: "BinaryFiV2" },
					{
						name: "KipseliV3";
						fields: [
							{
								name: "isBaseToQuote";
								type: "bool";
							},
						];
					},
					{
						name: "PerenaStarV2TrancheDeposit";
						fields: [
							{
								name: "kind";
								type: {
									defined: "PerenaTrancheKind";
								};
							},
						];
					},
					{
						name: "PerenaStarV2TrancheWithdrawFromExternal";
						fields: [
							{
								name: "kind";
								type: {
									defined: "PerenaTrancheKind";
								};
							},
							{
								name: "externalLiquiditySource";
								type: {
									option: "u8";
								};
							},
						];
					},
					{
						name: "Quay";
						fields: [
							{
								name: "sellBase";
								type: "bool";
							},
						];
					},
					{
						name: "HumidiFiRouter";
						fields: [
							{
								name: "claimedMs";
								type: "u64";
							},
							{
								name: "seedRng";
								type: {
									array: [
										"u8",
										32,
									];
								};
							},
							{
								name: "token";
								type: {
									array: [
										"u8",
										16,
									];
								};
							},
							{
								name: "isBaseToQuote";
								type: "bool";
							},
						];
					},
					{
						name: "HumidiFiRouterV2";
						fields: [
							{
								name: "routerId";
								type: "u64";
							},
							{
								name: "claimedMs";
								type: "u64";
							},
							{
								name: "seedRng";
								type: {
									array: [
										"u8",
										32,
									];
								};
							},
							{
								name: "token";
								type: {
									array: [
										"u8",
										16,
									];
								};
							},
							{
								name: "isBaseToQuote";
								type: "bool";
							},
						];
					},
					{
						name: "PumpWrappedBuyV6";
						fields: [
							{
								name: "claimCashback";
								type: "bool";
							},
							{
								name: "allowPartialFill";
								type: "bool";
							},
						];
					},
					{ name: "HyloRouter" },
					{
						name: "Memefun";
						fields: [
							{
								name: "quoteToBase";
								type: "bool";
							},
						];
					},
					{
						name: "HumidiFiRouterV3";
						fields: [
							{
								name: "routerId";
								type: "u64";
							},
							{
								name: "generation";
								type: "u64";
							},
							{
								name: "minted";
								type: "u64";
							},
							{
								name: "expiry";
								type: "u64";
							},
							{
								name: "seedRng";
								type: {
									array: [
										"u8",
										32,
									];
								};
							},
							{
								name: "token";
								type: {
									array: [
										"u8",
										16,
									];
								};
							},
							{
								name: "isBaseToQuote";
								type: "bool";
							},
						];
					},
					{
						name: "PumpWrappedBuyV7";
						fields: [
							{
								name: "allowPartialFill";
								type: "bool";
							},
							{
								name: "closeUserVolumeAccumulator";
								type: "bool";
							},
						];
					},
					{
						name: "PumpWrappedSellV6";
						fields: [
							{
								name: "closeUserVolumeAccumulator";
								type: "bool";
							},
						];
					},
					{
						name: "PumpSwapBuyV4";
						fields: [
							{
								name: "closeUserVolumeAccumulator";
								type: "bool";
							},
						];
					},
					{
						name: "PumpSwapSellV4";
						fields: [
							{
								name: "closeUserVolumeAccumulator";
								type: "bool";
							},
						];
					},
					{ name: "ZeroFiSwapV3" },
					{
						name: "DenaliV2";
						fields: [
							{
								name: "baseToQuote";
								type: "bool";
							},
						];
					},
					{
						name: "QuantumV2";
						fields: [
							{
								name: "side";
								type: {
									defined: "Side";
								};
							},
						];
					},
					{ name: "DrFraudsworthSolBuy" },
					{
						name: "DrFraudsworthSolSell";
						fields: [
							{
								name: "isZig";
								type: "bool";
							},
						];
					},
					{ name: "DrFraudsworthSplBuy" },
					{ name: "DrFraudsworthSplSell" },
					{ name: "DrFraudsworthVaultConvert" },
					{
						name: "BisonFiMarketBackedV2";
						fields: [
							{
								name: "aToB";
								type: "bool";
							},
						];
					},
					{
						name: "GoonFiV4";
						fields: [
							{
								name: "isBid";
								type: "bool";
							},
						];
					},
					{
						name: "BisonFiMarketBackedV3";
						fields: [
							{
								name: "aToB";
								type: "bool";
							},
						];
					},
					{
						name: "KipseliV4";
						fields: [
							{
								name: "isBaseToQuote";
								type: "bool";
							},
						];
					},
					{
						name: "ScorchV2";
						fields: [
							{
								name: "swapId";
								type: "u128";
							},
						];
					},
					{
						name: "TesseraVV3";
						fields: [
							{
								name: "side";
								type: {
									defined: "Side";
								};
							},
						];
					},
					{
						name: "QuantumV3";
						fields: [
							{
								name: "side";
								type: {
									defined: "Side";
								};
							},
						];
					},
					{
						name: "MeteoraDlmmPro";
						fields: [
							{
								name: "remainingAccountsInfo";
								type: {
									defined: "RemainingAccountsInfo";
								};
							},
						];
					},
					{ name: "HyloRouterV2" },
					{ name: "BinaryFiV3" },
					{
						name: "HadronV2";
						fields: [
							{
								name: "isX";
								type: "bool";
							},
						];
					},
					{ name: "ObsidianV2" },
					{
						name: "RiptideV2";
						fields: [
							{
								name: "amountIsTokenA";
								type: "bool";
							},
						];
					},
					{ name: "BinaryFiV4" },
					{ name: "LendReferralDepositUnderlying" },
					{ name: "LendReferralRedeemToUnderlying" },
					{ name: "LendReferralDepositFToken" },
					{ name: "LendReferralRedeemToFToken" },
					{ name: "RiseBuy" },
					{ name: "RiseSell" },
					{ name: "RiseLaunchBuy" },
					{ name: "RiseLaunchSell" },
					{
						name: "SendfunLaunchpad";
						fields: [
							{
								name: "isBuy";
								type: "bool";
							},
						];
					},
					{
						name: "SendfunDex";
						fields: [
							{
								name: "isBuy";
								type: "bool";
							},
						];
					},
					{
						name: "HumidiFiRouterToken";
						fields: [
							{
								name: "routerId";
								type: "u32";
							},
							{
								name: "generation";
								type: "u32";
							},
							{
								name: "minted";
								type: "u64";
							},
							{
								name: "ttl";
								type: "u16";
							},
							{
								name: "nonce";
								type: "u64";
							},
							{
								name: "flags";
								type: "u8";
							},
							{
								name: "token";
								type: {
									array: [
										"u8",
										32,
									];
								};
							},
							{
								name: "isBaseToQuote";
								type: "bool";
							},
						];
					},
					{ name: "ZeroFiSwapV4" },
					{
						name: "Magpi";
						fields: [
							{
								name: "buyBase";
								type: "bool";
							},
						];
					},
				];
			};
		},
		{
			name: "PerenaTrancheKind";
			type: {
				kind: "enum";
				variants: [
					{ name: "Junior" },
					{ name: "Senior" },
				];
			};
		},
		{
			name: "CandidateSwapWithBps";
			type: {
				kind: "struct";
				fields: [
					{
						name: "candidateSwap";
						type: {
							defined: "CandidateSwap";
						};
					},
					{
						name: "bps";
						type: "u32";
					},
				];
			};
		},
		{
			name: "CandidateSwap";
			type: {
				kind: "enum";
				variants: [
					{
						name: "HumidiFi";
						fields: [
							{
								name: "swapId";
								type: "u64";
							},
							{
								name: "isBaseToQuote";
								type: "bool";
							},
						];
					},
					{
						name: "TesseraV";
						fields: [
							{
								name: "side";
								type: {
									defined: "Side";
								};
							},
						];
					},
					{
						name: "HumidiFiV2";
						fields: [
							{
								name: "swapId";
								type: "u64";
							},
							{
								name: "isBaseToQuote";
								type: "bool";
							},
						];
					},
					{ name: "RaydiumV2" },
					{ name: "RaydiumClmm" },
					{
						name: "Whirlpool";
						fields: [
							{
								name: "aToB";
								type: "bool";
							},
						];
					},
					{ name: "ZeroFi" },
					{
						name: "BisonFiV2";
						fields: [
							{
								name: "aToB";
								type: "bool";
							},
						];
					},
					{
						name: "GoonFiV2";
						fields: [
							{
								name: "isBid";
								type: "bool";
							},
						];
					},
					{
						name: "GoonFiV3";
						fields: [
							{
								name: "isBid";
								type: "bool";
							},
						];
					},
					{
						name: "WhirlpoolV2";
						fields: [
							{
								name: "aToB";
								type: "bool";
							},
							{
								name: "remainingAccountsInfo";
								type: {
									option: {
										defined: "RemainingAccountsInfo";
									};
								};
							},
						];
					},
					{ name: "ZeroFiSwapV2" },
					{
						name: "BisonFiMarketBacked";
						fields: [
							{
								name: "aToB";
								type: "bool";
							},
						];
					},
					{ name: "RaydiumClmmV2" },
					{
						name: "TesseraVV2";
						fields: [
							{
								name: "side";
								type: {
									defined: "Side";
								};
							},
						];
					},
					{
						name: "HumidiFiRouter";
						fields: [
							{
								name: "claimedMs";
								type: "u64";
							},
							{
								name: "seedRng";
								type: {
									array: [
										"u8",
										32,
									];
								};
							},
							{
								name: "token";
								type: {
									array: [
										"u8",
										16,
									];
								};
							},
							{
								name: "isBaseToQuote";
								type: "bool";
							},
						];
					},
					{
						name: "HumidiFiRouterV2";
						fields: [
							{
								name: "routerId";
								type: "u64";
							},
							{
								name: "claimedMs";
								type: "u64";
							},
							{
								name: "seedRng";
								type: {
									array: [
										"u8",
										32,
									];
								};
							},
							{
								name: "token";
								type: {
									array: [
										"u8",
										16,
									];
								};
							},
							{
								name: "isBaseToQuote";
								type: "bool";
							},
						];
					},
					{
						name: "HumidiFiRouterV3";
						fields: [
							{
								name: "routerId";
								type: "u64";
							},
							{
								name: "generation";
								type: "u64";
							},
							{
								name: "minted";
								type: "u64";
							},
							{
								name: "expiry";
								type: "u64";
							},
							{
								name: "seedRng";
								type: {
									array: [
										"u8",
										32,
									];
								};
							},
							{
								name: "token";
								type: {
									array: [
										"u8",
										16,
									];
								};
							},
							{
								name: "isBaseToQuote";
								type: "bool";
							},
						];
					},
					{ name: "ZeroFiSwapV3" },
					{
						name: "BisonFiMarketBackedV2";
						fields: [
							{
								name: "aToB";
								type: "bool";
							},
						];
					},
					{
						name: "GoonFiV4";
						fields: [
							{
								name: "isBid";
								type: "bool";
							},
						];
					},
					{
						name: "BisonFiMarketBackedV3";
						fields: [
							{
								name: "aToB";
								type: "bool";
							},
						];
					},
					{
						name: "TesseraVV3";
						fields: [
							{
								name: "side";
								type: {
									defined: "Side";
								};
							},
						];
					},
					{
						name: "ScorchV2";
						fields: [
							{
								name: "swapId";
								type: "u128";
							},
						];
					},
					{
						name: "HumidiFiRouterToken";
						fields: [
							{
								name: "routerId";
								type: "u32";
							},
							{
								name: "generation";
								type: "u32";
							},
							{
								name: "minted";
								type: "u64";
							},
							{
								name: "ttl";
								type: "u16";
							},
							{
								name: "nonce";
								type: "u64";
							},
							{
								name: "flags";
								type: "u8";
							},
							{
								name: "token";
								type: {
									array: [
										"u8",
										32,
									];
								};
							},
							{
								name: "isBaseToQuote";
								type: "bool";
							},
						];
					},
					{ name: "ZeroFiSwapV4" },
					{
						name: "Manifest";
						fields: [
							{
								name: "side";
								type: {
									defined: "Side";
								};
							},
						];
					},
				];
			};
		},
		{
			name: "SanctumSolsSwapType";
			type: {
				kind: "enum";
				variants: [
					{ name: "Mint" },
					{ name: "Claim" },
					{ name: "ClaimHolding" },
				];
			};
		},
		{
			name: "HyloSwapType";
			type: {
				kind: "enum";
				variants: [
					{ name: "MintStable" },
					{ name: "RedeemStable" },
					{ name: "MintLever" },
					{ name: "RedeemLever" },
					{ name: "SwapStableToLever" },
					{ name: "SwapLeverToStable" },
					{ name: "StabilityPoolDeposit" },
					{ name: "StabilityPoolWithdraw" },
				];
			};
		},
		{
			name: "SwapEvent";
			type: {
				kind: "struct";
				fields: [
					{
						name: "amm";
						type: "publicKey";
					},
					{
						name: "inputMint";
						type: "publicKey";
					},
					{
						name: "inputAmount";
						type: "u64";
					},
					{
						name: "outputMint";
						type: "publicKey";
					},
					{
						name: "outputAmount";
						type: "u64";
					},
				];
			};
		},
		{
			name: "SwapEventV2";
			type: {
				kind: "struct";
				fields: [
					{
						name: "inputMint";
						type: "publicKey";
					},
					{
						name: "inputAmount";
						type: "u64";
					},
					{
						name: "outputMint";
						type: "publicKey";
					},
					{
						name: "outputAmount";
						type: "u64";
					},
					{
						name: "amm";
						type: "publicKey";
					},
				];
			};
		},
		{
			name: "SwapsEvent";
			type: {
				kind: "struct";
				fields: [
					{
						name: "swapEvents";
						type: {
							vec: {
								defined: "SwapEventV2";
							};
						};
					},
				];
			};
		},
		{
			name: "TokenLedger";
			type: {
				kind: "struct";
				fields: [
					{
						name: "tokenAccount";
						type: "publicKey";
					},
					{
						name: "amount";
						type: "u64";
					},
				];
			};
		},
		{
			name: "BestSwapOutAmountViolation";
			type: {
				kind: "struct";
				fields: [
					{
						name: "expectedOutAmount";
						type: "u64";
					},
					{
						name: "outAmount";
						type: "u64";
					},
				];
			};
		},
		{
			name: "CandidateSwapResult";
			type: {
				kind: "enum";
				variants: [
					{
						name: "OutAmount";
						fields: [
							"u64",
						];
					},
					{
						name: "ProgramError";
						fields: [
							"u64",
						];
					},
				];
			};
		},
		{
			name: "CandidateSwapResults";
			type: {
				kind: "struct";
				fields: [
					{
						name: "results";
						type: {
							vec: {
								defined: "CandidateSwapResult";
							};
						};
					},
				];
			};
		},
		{
			name: "CandidateSwapQuoteError";
			type: {
				kind: "struct";
				fields: [
					{
						name: "candidateIndex";
						type: "u64";
					},
					{
						name: "inAmount";
						type: "u64";
					},
					{
						name: "errorCode";
						type: "u64";
					},
				];
			};
		},
		{
			name: "HopSlippage";
			type: {
				kind: "struct";
				fields: [
					{
						name: "quotedOutAmount";
						type: "u64";
					},
					{
						name: "slippageBps";
						type: "u16";
					},
				];
			};
		},
	];
	events: [
		{
			name: "FeeEvent";
			fields: [
				{
					name: "account";
					type: "publicKey";
					index: false;
				},
				{
					name: "mint";
					type: "publicKey";
					index: false;
				},
				{
					name: "amount";
					type: "u64";
					index: false;
				},
			];
		},
		{
			name: "SwapEvent";
			fields: [
				{
					name: "amm";
					type: "publicKey";
					index: false;
				},
				{
					name: "inputMint";
					type: "publicKey";
					index: false;
				},
				{
					name: "inputAmount";
					type: "u64";
					index: false;
				},
				{
					name: "outputMint";
					type: "publicKey";
					index: false;
				},
				{
					name: "outputAmount";
					type: "u64";
					index: false;
				},
			];
		},
		{
			name: "SwapsEvent";
			fields: [
				{
					name: "swapEvents";
					type: {
						vec: {
							defined: "SwapEventV2";
						};
					};
					index: false;
				},
			];
		},
		{
			name: "CandidateSwapResults";
			fields: [
				{
					name: "results";
					type: {
						vec: {
							defined: "CandidateSwapResult";
						};
					};
					index: false;
				},
			];
		},
		{
			name: "CandidateSwapQuoteError";
			fields: [
				{
					name: "candidateIndex";
					type: "u64";
					index: false;
				},
				{
					name: "inAmount";
					type: "u64";
					index: false;
				},
				{
					name: "errorCode";
					type: "u64";
					index: false;
				},
			];
		},
		{
			name: "BestSwapOutAmountViolation";
			fields: [
				{
					name: "expectedOutAmount";
					type: "u64";
					index: false;
				},
				{
					name: "outAmount";
					type: "u64";
					index: false;
				},
			];
		},
	];
	errors: [
		{
			code: 6000;
			name: "EmptyRoute";
			msg: "Empty route";
		},
		{
			code: 6001;
			name: "SlippageToleranceExceeded";
			msg: "Slippage tolerance exceeded";
		},
		{
			code: 6002;
			name: "InvalidCalculation";
			msg: "Invalid calculation";
		},
		{
			code: 6003;
			name: "MissingPlatformFeeAccount";
			msg: "Missing platform fee account";
		},
		{
			code: 6004;
			name: "InvalidSlippage";
			msg: "Invalid slippage";
		},
		{
			code: 6005;
			name: "NotEnoughPercent";
			msg: "Not enough percent to 100";
		},
		{
			code: 6006;
			name: "InvalidInputIndex";
			msg: "Token input index is invalid";
		},
		{
			code: 6007;
			name: "InvalidOutputIndex";
			msg: "Token output index is invalid";
		},
		{
			code: 6008;
			name: "NotEnoughAccountKeys";
			msg: "Not Enough Account keys";
		},
		{
			code: 6009;
			name: "NonZeroMinimumOutAmountNotSupported";
			msg: "Non zero minimum out amount not supported";
		},
		{
			code: 6010;
			name: "InvalidRoutePlan";
			msg: "Invalid route plan";
		},
		{
			code: 6011;
			name: "InvalidReferralAuthority";
			msg: "Invalid referral authority";
		},
		{
			code: 6012;
			name: "LedgerTokenAccountDoesNotMatch";
			msg: "Token account doesn't match the ledger";
		},
		{
			code: 6013;
			name: "InvalidTokenLedger";
			msg: "Invalid token ledger";
		},
		{
			code: 6014;
			name: "IncorrectTokenProgramID";
			msg: "Token program ID is invalid";
		},
		{
			code: 6015;
			name: "TokenProgramNotProvided";
			msg: "Token program not provided";
		},
		{
			code: 6016;
			name: "SwapNotSupported";
			msg: "Swap not supported";
		},
		{
			code: 6017;
			name: "ExactOutAmountNotMatched";
			msg: "Exact out amount doesn't match";
		},
		{
			code: 6018;
			name: "SourceAndDestinationMintCannotBeTheSame";
			msg: "Source mint and destination mint cannot the same";
		},
		{
			code: 6019;
			name: "InvalidMint";
			msg: "Invalid mint";
		},
		{
			code: 6020;
			name: "InvalidProgramAuthority";
			msg: "Invalid program authority";
		},
		{
			code: 6021;
			name: "InvalidOutputTokenAccount";
			msg: "Invalid output token account";
		},
		{
			code: 6022;
			name: "InvalidFeeWallet";
			msg: "Invalid fee wallet";
		},
		{
			code: 6023;
			name: "InvalidAuthority";
			msg: "Invalid authority";
		},
		{
			code: 6024;
			name: "InsufficientFunds";
			msg: "Insufficient funds";
		},
		{
			code: 6025;
			name: "InvalidTokenAccount";
			msg: "Invalid token account";
		},
		{
			code: 6026;
			name: "BondingCurveAlreadyCompleted";
			msg: "Bonding curve already completed";
		},
		{
			code: 6027;
			name: "IncorrectSwapProgramId";
			msg: "Swap program ID is invalid";
		},
	];
};

export const IDL: Jupiter = {
	version: "0.1.0",
	name: "jupiter",
	instructions: [
		{
			name: "claim",
			accounts: [
				{
					name: "wallet",
					isMut: true,
					isSigner: false,
				},
				{
					name: "programAuthority",
					isMut: true,
					isSigner: false,
				},
				{
					name: "systemProgram",
					isMut: false,
					isSigner: false,
				},
			],
			args: [
				{
					name: "id",
					type: "u8",
				},
			],
			returns: "u64",
		},
		{
			name: "claimToken",
			accounts: [
				{
					name: "payer",
					isMut: true,
					isSigner: true,
				},
				{
					name: "wallet",
					isMut: false,
					isSigner: false,
				},
				{
					name: "programAuthority",
					isMut: false,
					isSigner: false,
				},
				{
					name: "programTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "destinationTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "mint",
					isMut: false,
					isSigner: false,
				},
				{
					name: "tokenProgram",
					isMut: false,
					isSigner: false,
				},
				{
					name: "associatedTokenProgram",
					isMut: false,
					isSigner: false,
				},
				{
					name: "systemProgram",
					isMut: false,
					isSigner: false,
				},
			],
			args: [
				{
					name: "id",
					type: "u8",
				},
			],
			returns: "u64",
		},
		{
			name: "closeToken",
			accounts: [
				{
					name: "operator",
					isMut: false,
					isSigner: true,
				},
				{
					name: "wallet",
					isMut: true,
					isSigner: false,
				},
				{
					name: "programAuthority",
					isMut: false,
					isSigner: false,
				},
				{
					name: "programTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "mint",
					isMut: true,
					isSigner: false,
				},
				{
					name: "tokenProgram",
					isMut: false,
					isSigner: false,
				},
			],
			args: [
				{
					name: "id",
					type: "u8",
				},
				{
					name: "burnAll",
					type: "bool",
				},
			],
		},
		{
			name: "withdrawTokenAccountExcessLamports",
			accounts: [
				{
					name: "operator",
					isMut: false,
					isSigner: true,
				},
				{
					name: "wallet",
					isMut: true,
					isSigner: false,
				},
				{
					name: "programAuthority",
					isMut: false,
					isSigner: false,
				},
				{
					name: "tokenProgram",
					isMut: false,
					isSigner: false,
				},
			],
			args: [
				{
					name: "id",
					type: "u8",
				},
			],
		},
		{
			name: "createIdempotentAssociatedTokenAccount",
			accounts: [
				{
					name: "payer",
					isMut: true,
					isSigner: true,
				},
				{
					name: "associatedTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "owner",
					isMut: false,
					isSigner: true,
				},
				{
					name: "mint",
					isMut: false,
					isSigner: false,
				},
				{
					name: "associatedTokenProgram",
					isMut: false,
					isSigner: false,
				},
				{
					name: "systemProgram",
					isMut: false,
					isSigner: false,
				},
				{
					name: "tokenProgram",
					isMut: false,
					isSigner: false,
				},
				{
					name: "closeAuthority",
					isMut: false,
					isSigner: false,
				},
			],
			args: [],
		},
		{
			name: "createTokenLedger",
			accounts: [
				{
					name: "tokenLedger",
					isMut: true,
					isSigner: true,
				},
				{
					name: "payer",
					isMut: true,
					isSigner: true,
				},
				{
					name: "systemProgram",
					isMut: false,
					isSigner: false,
				},
			],
			args: [],
		},
		{
			name: "createTokenAccount",
			accounts: [
				{
					name: "tokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "user",
					isMut: true,
					isSigner: true,
				},
				{
					name: "mint",
					isMut: false,
					isSigner: false,
				},
				{
					name: "tokenProgram",
					isMut: false,
					isSigner: false,
				},
				{
					name: "systemProgram",
					isMut: false,
					isSigner: false,
				},
			],
			args: [
				{
					name: "bump",
					type: "u8",
				},
			],
		},
		{
			name: "closeWsolTokenAccount",
			accounts: [
				{
					name: "tokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "user",
					isMut: true,
					isSigner: true,
				},
				{
					name: "tokenProgram",
					isMut: false,
					isSigner: false,
				},
				{
					name: "systemProgram",
					isMut: false,
					isSigner: false,
				},
			],
			args: [],
		},
		{
			name: "exactOutRoute",
			accounts: [
				{
					name: "tokenProgram",
					isMut: false,
					isSigner: false,
				},
				{
					name: "userTransferAuthority",
					isMut: false,
					isSigner: true,
				},
				{
					name: "userSourceTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "userDestinationTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "destinationTokenAccount",
					isMut: true,
					isSigner: false,
					isOptional: true,
				},
				{
					name: "sourceMint",
					isMut: false,
					isSigner: false,
				},
				{
					name: "destinationMint",
					isMut: false,
					isSigner: false,
				},
				{
					name: "platformFeeAccount",
					isMut: true,
					isSigner: false,
					isOptional: true,
				},
				{
					name: "token2022Program",
					isMut: false,
					isSigner: false,
					isOptional: true,
				},
				{
					name: "eventAuthority",
					isMut: false,
					isSigner: false,
				},
				{
					name: "program",
					isMut: false,
					isSigner: false,
				},
			],
			args: [
				{
					name: "routePlan",
					type: {
						vec: {
							defined: "RoutePlanStep",
						},
					},
				},
				{
					name: "outAmount",
					type: "u64",
				},
				{
					name: "quotedInAmount",
					type: "u64",
				},
				{
					name: "slippageBps",
					type: "u16",
				},
				{
					name: "platformFeeBps",
					type: "u8",
				},
			],
			returns: "u64",
		},
		{
			name: "route",
			docs: [
				"route_plan Topologically sorted trade DAG",
			],
			accounts: [
				{
					name: "tokenProgram",
					isMut: false,
					isSigner: false,
				},
				{
					name: "userTransferAuthority",
					isMut: false,
					isSigner: true,
				},
				{
					name: "userSourceTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "userDestinationTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "destinationTokenAccount",
					isMut: true,
					isSigner: false,
					isOptional: true,
				},
				{
					name: "destinationMint",
					isMut: false,
					isSigner: false,
				},
				{
					name: "platformFeeAccount",
					isMut: true,
					isSigner: false,
					isOptional: true,
				},
				{
					name: "eventAuthority",
					isMut: false,
					isSigner: false,
				},
				{
					name: "program",
					isMut: false,
					isSigner: false,
				},
			],
			args: [
				{
					name: "routePlan",
					type: {
						vec: {
							defined: "RoutePlanStep",
						},
					},
				},
				{
					name: "inAmount",
					type: "u64",
				},
				{
					name: "quotedOutAmount",
					type: "u64",
				},
				{
					name: "slippageBps",
					type: "u16",
				},
				{
					name: "platformFeeBps",
					type: "u8",
				},
			],
			returns: "u64",
		},
		{
			name: "routeWithTokenLedger",
			accounts: [
				{
					name: "tokenProgram",
					isMut: false,
					isSigner: false,
				},
				{
					name: "userTransferAuthority",
					isMut: false,
					isSigner: true,
				},
				{
					name: "userSourceTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "userDestinationTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "destinationTokenAccount",
					isMut: true,
					isSigner: false,
					isOptional: true,
				},
				{
					name: "destinationMint",
					isMut: false,
					isSigner: false,
				},
				{
					name: "platformFeeAccount",
					isMut: true,
					isSigner: false,
					isOptional: true,
				},
				{
					name: "tokenLedger",
					isMut: false,
					isSigner: false,
				},
				{
					name: "eventAuthority",
					isMut: false,
					isSigner: false,
				},
				{
					name: "program",
					isMut: false,
					isSigner: false,
				},
			],
			args: [
				{
					name: "routePlan",
					type: {
						vec: {
							defined: "RoutePlanStep",
						},
					},
				},
				{
					name: "quotedOutAmount",
					type: "u64",
				},
				{
					name: "slippageBps",
					type: "u16",
				},
				{
					name: "platformFeeBps",
					type: "u8",
				},
			],
			returns: "u64",
		},
		{
			name: "setTokenLedger",
			accounts: [
				{
					name: "tokenLedger",
					isMut: true,
					isSigner: false,
				},
				{
					name: "tokenAccount",
					isMut: false,
					isSigner: false,
				},
			],
			args: [],
		},
		{
			name: "sharedAccountsExactOutRoute",
			docs: [
				"Route by using program owned token accounts and open orders accounts.",
			],
			accounts: [
				{
					name: "tokenProgram",
					isMut: false,
					isSigner: false,
				},
				{
					name: "programAuthority",
					isMut: false,
					isSigner: false,
				},
				{
					name: "userTransferAuthority",
					isMut: false,
					isSigner: true,
				},
				{
					name: "sourceTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "programSourceTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "programDestinationTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "destinationTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "sourceMint",
					isMut: false,
					isSigner: false,
				},
				{
					name: "destinationMint",
					isMut: false,
					isSigner: false,
				},
				{
					name: "platformFeeAccount",
					isMut: true,
					isSigner: false,
					isOptional: true,
				},
				{
					name: "token2022Program",
					isMut: false,
					isSigner: false,
					isOptional: true,
				},
				{
					name: "eventAuthority",
					isMut: false,
					isSigner: false,
				},
				{
					name: "program",
					isMut: false,
					isSigner: false,
				},
			],
			args: [
				{
					name: "id",
					type: "u8",
				},
				{
					name: "routePlan",
					type: {
						vec: {
							defined: "RoutePlanStep",
						},
					},
				},
				{
					name: "outAmount",
					type: "u64",
				},
				{
					name: "quotedInAmount",
					type: "u64",
				},
				{
					name: "slippageBps",
					type: "u16",
				},
				{
					name: "platformFeeBps",
					type: "u8",
				},
			],
			returns: "u64",
		},
		{
			name: "sharedAccountsRoute",
			docs: [
				"Route by using program owned token accounts and open orders accounts.",
			],
			accounts: [
				{
					name: "tokenProgram",
					isMut: false,
					isSigner: false,
				},
				{
					name: "programAuthority",
					isMut: false,
					isSigner: false,
				},
				{
					name: "userTransferAuthority",
					isMut: false,
					isSigner: true,
				},
				{
					name: "sourceTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "programSourceTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "programDestinationTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "destinationTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "sourceMint",
					isMut: false,
					isSigner: false,
				},
				{
					name: "destinationMint",
					isMut: false,
					isSigner: false,
				},
				{
					name: "platformFeeAccount",
					isMut: true,
					isSigner: false,
					isOptional: true,
				},
				{
					name: "token2022Program",
					isMut: false,
					isSigner: false,
					isOptional: true,
				},
				{
					name: "eventAuthority",
					isMut: false,
					isSigner: false,
				},
				{
					name: "program",
					isMut: false,
					isSigner: false,
				},
			],
			args: [
				{
					name: "id",
					type: "u8",
				},
				{
					name: "routePlan",
					type: {
						vec: {
							defined: "RoutePlanStep",
						},
					},
				},
				{
					name: "inAmount",
					type: "u64",
				},
				{
					name: "quotedOutAmount",
					type: "u64",
				},
				{
					name: "slippageBps",
					type: "u16",
				},
				{
					name: "platformFeeBps",
					type: "u8",
				},
			],
			returns: "u64",
		},
		{
			name: "sharedAccountsRouteWithTokenLedger",
			accounts: [
				{
					name: "tokenProgram",
					isMut: false,
					isSigner: false,
				},
				{
					name: "programAuthority",
					isMut: false,
					isSigner: false,
				},
				{
					name: "userTransferAuthority",
					isMut: false,
					isSigner: true,
				},
				{
					name: "sourceTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "programSourceTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "programDestinationTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "destinationTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "sourceMint",
					isMut: false,
					isSigner: false,
				},
				{
					name: "destinationMint",
					isMut: false,
					isSigner: false,
				},
				{
					name: "platformFeeAccount",
					isMut: true,
					isSigner: false,
					isOptional: true,
				},
				{
					name: "token2022Program",
					isMut: false,
					isSigner: false,
					isOptional: true,
				},
				{
					name: "tokenLedger",
					isMut: false,
					isSigner: false,
				},
				{
					name: "eventAuthority",
					isMut: false,
					isSigner: false,
				},
				{
					name: "program",
					isMut: false,
					isSigner: false,
				},
			],
			args: [
				{
					name: "id",
					type: "u8",
				},
				{
					name: "routePlan",
					type: {
						vec: {
							defined: "RoutePlanStep",
						},
					},
				},
				{
					name: "quotedOutAmount",
					type: "u64",
				},
				{
					name: "slippageBps",
					type: "u16",
				},
				{
					name: "platformFeeBps",
					type: "u8",
				},
			],
			returns: "u64",
		},
		{
			name: "exactOutRouteV2",
			accounts: [
				{
					name: "userTransferAuthority",
					isMut: false,
					isSigner: true,
				},
				{
					name: "userSourceTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "userDestinationTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "sourceMint",
					isMut: false,
					isSigner: false,
				},
				{
					name: "destinationMint",
					isMut: false,
					isSigner: false,
				},
				{
					name: "sourceTokenProgram",
					isMut: false,
					isSigner: false,
				},
				{
					name: "destinationTokenProgram",
					isMut: false,
					isSigner: false,
				},
				{
					name: "destinationTokenAccount",
					isMut: true,
					isSigner: false,
					isOptional: true,
				},
				{
					name: "eventAuthority",
					isMut: false,
					isSigner: false,
				},
				{
					name: "program",
					isMut: false,
					isSigner: false,
				},
			],
			args: [
				{
					name: "outAmount",
					type: "u64",
				},
				{
					name: "quotedInAmount",
					type: "u64",
				},
				{
					name: "slippageBps",
					type: "u16",
				},
				{
					name: "platformFeeBps",
					type: "u16",
				},
				{
					name: "positiveSlippageBps",
					type: "u16",
				},
				{
					name: "routePlan",
					type: {
						vec: {
							defined: "RoutePlanStepV2",
						},
					},
				},
			],
			returns: "u64",
		},
		{
			name: "routeV2",
			accounts: [
				{
					name: "userTransferAuthority",
					isMut: false,
					isSigner: true,
				},
				{
					name: "userSourceTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "userDestinationTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "sourceMint",
					isMut: false,
					isSigner: false,
				},
				{
					name: "destinationMint",
					isMut: false,
					isSigner: false,
				},
				{
					name: "sourceTokenProgram",
					isMut: false,
					isSigner: false,
				},
				{
					name: "destinationTokenProgram",
					isMut: false,
					isSigner: false,
				},
				{
					name: "destinationTokenAccount",
					isMut: true,
					isSigner: false,
					isOptional: true,
				},
				{
					name: "eventAuthority",
					isMut: false,
					isSigner: false,
				},
				{
					name: "program",
					isMut: false,
					isSigner: false,
				},
			],
			args: [
				{
					name: "inAmount",
					type: "u64",
				},
				{
					name: "quotedOutAmount",
					type: "u64",
				},
				{
					name: "slippageBps",
					type: "u16",
				},
				{
					name: "platformFeeBps",
					type: "u16",
				},
				{
					name: "positiveSlippageBps",
					type: "u16",
				},
				{
					name: "routePlan",
					type: {
						vec: {
							defined: "RoutePlanStepV2",
						},
					},
				},
			],
			returns: "u64",
		},
		{
			name: "sharedAccountsExactOutRouteV2",
			accounts: [
				{
					name: "programAuthority",
					isMut: false,
					isSigner: false,
				},
				{
					name: "userTransferAuthority",
					isMut: false,
					isSigner: true,
				},
				{
					name: "sourceTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "programSourceTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "programDestinationTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "destinationTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "sourceMint",
					isMut: false,
					isSigner: false,
				},
				{
					name: "destinationMint",
					isMut: false,
					isSigner: false,
				},
				{
					name: "sourceTokenProgram",
					isMut: false,
					isSigner: false,
				},
				{
					name: "destinationTokenProgram",
					isMut: false,
					isSigner: false,
				},
				{
					name: "eventAuthority",
					isMut: false,
					isSigner: false,
				},
				{
					name: "program",
					isMut: false,
					isSigner: false,
				},
			],
			args: [
				{
					name: "id",
					type: "u8",
				},
				{
					name: "outAmount",
					type: "u64",
				},
				{
					name: "quotedInAmount",
					type: "u64",
				},
				{
					name: "slippageBps",
					type: "u16",
				},
				{
					name: "platformFeeBps",
					type: "u16",
				},
				{
					name: "positiveSlippageBps",
					type: "u16",
				},
				{
					name: "routePlan",
					type: {
						vec: {
							defined: "RoutePlanStepV2",
						},
					},
				},
			],
			returns: "u64",
		},
		{
			name: "sharedAccountsRouteV2",
			accounts: [
				{
					name: "programAuthority",
					isMut: false,
					isSigner: false,
				},
				{
					name: "userTransferAuthority",
					isMut: false,
					isSigner: true,
				},
				{
					name: "sourceTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "programSourceTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "programDestinationTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "destinationTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "sourceMint",
					isMut: false,
					isSigner: false,
				},
				{
					name: "destinationMint",
					isMut: false,
					isSigner: false,
				},
				{
					name: "sourceTokenProgram",
					isMut: false,
					isSigner: false,
				},
				{
					name: "destinationTokenProgram",
					isMut: false,
					isSigner: false,
				},
				{
					name: "eventAuthority",
					isMut: false,
					isSigner: false,
				},
				{
					name: "program",
					isMut: false,
					isSigner: false,
				},
			],
			args: [
				{
					name: "id",
					type: "u8",
				},
				{
					name: "inAmount",
					type: "u64",
				},
				{
					name: "quotedOutAmount",
					type: "u64",
				},
				{
					name: "slippageBps",
					type: "u16",
				},
				{
					name: "platformFeeBps",
					type: "u16",
				},
				{
					name: "positiveSlippageBps",
					type: "u16",
				},
				{
					name: "routePlan",
					type: {
						vec: {
							defined: "RoutePlanStepV2",
						},
					},
				},
			],
			returns: "u64",
		},
		{
			name: "routeWithAttestation",
			accounts: [
				{
					name: "userTransferAuthority",
					isMut: false,
					isSigner: true,
				},
				{
					name: "userSourceTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "userDestinationTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "sourceMint",
					isMut: false,
					isSigner: false,
				},
				{
					name: "destinationMint",
					isMut: false,
					isSigner: false,
				},
				{
					name: "sourceTokenProgram",
					isMut: false,
					isSigner: false,
				},
				{
					name: "destinationTokenProgram",
					isMut: false,
					isSigner: false,
				},
				{
					name: "destinationTokenAccount",
					isMut: true,
					isSigner: false,
					isOptional: true,
				},
				{
					name: "eventAuthority",
					isMut: false,
					isSigner: false,
				},
				{
					name: "program",
					isMut: false,
					isSigner: false,
				},
			],
			args: [
				{
					name: "inAmount",
					type: "u64",
				},
				{
					name: "quotedOutAmount",
					type: "u64",
				},
				{
					name: "slippageBps",
					type: "u16",
				},
				{
					name: "platformFeeBps",
					type: "u16",
				},
				{
					name: "positiveSlippageBps",
					type: "u16",
				},
				{
					name: "routePlan",
					type: {
						vec: {
							defined: "RoutePlanStepV2",
						},
					},
				},
				{
					name: "attestation",
					type: {
						array: [
							"u8",
							74,
						],
					},
				},
			],
			returns: "u64",
		},
		{
			name: "sharedAccountsRouteWithAttestation",
			accounts: [
				{
					name: "programAuthority",
					isMut: false,
					isSigner: false,
				},
				{
					name: "userTransferAuthority",
					isMut: false,
					isSigner: true,
				},
				{
					name: "sourceTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "programSourceTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "programDestinationTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "destinationTokenAccount",
					isMut: true,
					isSigner: false,
				},
				{
					name: "sourceMint",
					isMut: false,
					isSigner: false,
				},
				{
					name: "destinationMint",
					isMut: false,
					isSigner: false,
				},
				{
					name: "sourceTokenProgram",
					isMut: false,
					isSigner: false,
				},
				{
					name: "destinationTokenProgram",
					isMut: false,
					isSigner: false,
				},
				{
					name: "eventAuthority",
					isMut: false,
					isSigner: false,
				},
				{
					name: "program",
					isMut: false,
					isSigner: false,
				},
			],
			args: [
				{
					name: "id",
					type: "u8",
				},
				{
					name: "inAmount",
					type: "u64",
				},
				{
					name: "quotedOutAmount",
					type: "u64",
				},
				{
					name: "slippageBps",
					type: "u16",
				},
				{
					name: "platformFeeBps",
					type: "u16",
				},
				{
					name: "positiveSlippageBps",
					type: "u16",
				},
				{
					name: "routePlan",
					type: {
						vec: {
							defined: "RoutePlanStepV2",
						},
					},
				},
				{
					name: "attestation",
					type: {
						array: [
							"u8",
							74,
						],
					},
				},
			],
			returns: "u64",
		},
	],
	accounts: [
		{
			name: "TokenLedger",
			type: {
				kind: "struct",
				fields: [
					{
						name: "tokenAccount",
						type: "publicKey",
					},
					{
						name: "amount",
						type: "u64",
					},
				],
			},
		},
	],
	types: [
		{
			name: "FeeEvent",
			type: {
				kind: "struct",
				fields: [
					{
						name: "account",
						type: "publicKey",
					},
					{
						name: "mint",
						type: "publicKey",
					},
					{
						name: "amount",
						type: "u64",
					},
				],
			},
		},
		{
			name: "RemainingAccountsInfo",
			type: {
				kind: "struct",
				fields: [
					{
						name: "slices",
						type: {
							vec: {
								defined: "RemainingAccountsSlice",
							},
						},
					},
				],
			},
		},
		{
			name: "RemainingAccountsSlice",
			type: {
				kind: "struct",
				fields: [
					{
						name: "accountsType",
						type: "u8",
					},
					{
						name: "length",
						type: "u8",
					},
				],
			},
		},
		{
			name: "AccountsType",
			type: {
				kind: "enum",
				variants: [
					{ name: "TransferHookA" },
					{ name: "TransferHookB" },
					{ name: "TransferHookReward" },
					{ name: "TransferHookInput" },
					{ name: "TransferHookIntermediate" },
					{ name: "TransferHookOutput" },
					{ name: "SupplementalTickArrays" },
					{ name: "SupplementalTickArraysOne" },
					{ name: "SupplementalTickArraysTwo" },
				],
			},
		},
		{
			name: "DefiTunaAccountsType",
			type: {
				kind: "enum",
				variants: [
					{ name: "TransferHookA" },
					{ name: "TransferHookB" },
					{ name: "TransferHookInput" },
					{ name: "TransferHookIntermediate" },
					{ name: "TransferHookOutput" },
					{ name: "SupplementalTickArrays" },
					{ name: "SupplementalTickArraysOne" },
					{ name: "SupplementalTickArraysTwo" },
				],
			},
		},
		{
			name: "RoutePlanStep",
			type: {
				kind: "struct",
				fields: [
					{
						name: "swap",
						type: {
							defined: "Swap",
						},
					},
					{
						name: "percent",
						type: "u8",
					},
					{
						name: "inputIndex",
						type: "u8",
					},
					{
						name: "outputIndex",
						type: "u8",
					},
				],
			},
		},
		{
			name: "RoutePlanStepV2",
			type: {
				kind: "struct",
				fields: [
					{
						name: "swap",
						type: {
							defined: "Swap",
						},
					},
					{
						name: "bps",
						type: "u16",
					},
					{
						name: "inputIndex",
						type: "u8",
					},
					{
						name: "outputIndex",
						type: "u8",
					},
				],
			},
		},
		{
			name: "Side",
			type: {
				kind: "enum",
				variants: [
					{ name: "Bid" },
					{ name: "Ask" },
				],
			},
		},
		{
			name: "BisonFiPredictSide",
			type: {
				kind: "enum",
				variants: [
					{ name: "Yes" },
					{ name: "No" },
				],
			},
		},
		{
			name: "Swap",
			type: {
				kind: "enum",
				variants: [
					{ name: "Saber" },
					{ name: "SaberAddDecimalsDeposit" },
					{ name: "SaberAddDecimalsWithdraw" },
					{ name: "TokenSwap" },
					{ name: "Sencha" },
					{ name: "Step" },
					{ name: "Cropper" },
					{ name: "Raydium" },
					{
						name: "Crema",
						fields: [
							{
								name: "aToB",
								type: "bool",
							},
						],
					},
					{ name: "Lifinity" },
					{ name: "Mercurial" },
					{ name: "Cykura" },
					{
						name: "Serum",
						fields: [
							{
								name: "side",
								type: {
									defined: "Side",
								},
							},
						],
					},
					{ name: "MarinadeDeposit" },
					{ name: "MarinadeUnstake" },
					{
						name: "Aldrin",
						fields: [
							{
								name: "side",
								type: {
									defined: "Side",
								},
							},
						],
					},
					{
						name: "AldrinV2",
						fields: [
							{
								name: "side",
								type: {
									defined: "Side",
								},
							},
						],
					},
					{
						name: "Whirlpool",
						fields: [
							{
								name: "aToB",
								type: "bool",
							},
						],
					},
					{
						name: "Invariant",
						fields: [
							{
								name: "xToY",
								type: "bool",
							},
						],
					},
					{ name: "Meteora" },
					{ name: "GooseFX" },
					{
						name: "DeltaFi",
						fields: [
							{
								name: "stable",
								type: "bool",
							},
						],
					},
					{ name: "Balansol" },
					{
						name: "MarcoPolo",
						fields: [
							{
								name: "xToY",
								type: "bool",
							},
						],
					},
					{
						name: "Dradex",
						fields: [
							{
								name: "side",
								type: {
									defined: "Side",
								},
							},
						],
					},
					{ name: "LifinityV2" },
					{ name: "RaydiumClmm" },
					{
						name: "Openbook",
						fields: [
							{
								name: "side",
								type: {
									defined: "Side",
								},
							},
						],
					},
					{
						name: "Phoenix",
						fields: [
							{
								name: "side",
								type: {
									defined: "Side",
								},
							},
						],
					},
					{
						name: "Symmetry",
						fields: [
							{
								name: "fromTokenId",
								type: "u64",
							},
							{
								name: "toTokenId",
								type: "u64",
							},
						],
					},
					{ name: "TokenSwapV2" },
					{ name: "HeliumTreasuryManagementRedeemV0" },
					{ name: "StakeDexStakeWrappedSol" },
					{
						name: "StakeDexSwapViaStake",
						fields: [
							{
								name: "bridgeStakeSeed",
								type: "u32",
							},
						],
					},
					{ name: "GooseFXV2" },
					{ name: "Perps" },
					{ name: "PerpsAddLiquidity" },
					{ name: "PerpsRemoveLiquidity" },
					{ name: "MeteoraDlmm" },
					{
						name: "OpenBookV2",
						fields: [
							{
								name: "side",
								type: {
									defined: "Side",
								},
							},
						],
					},
					{ name: "RaydiumClmmV2" },
					{
						name: "StakeDexPrefundWithdrawStakeAndDepositStake",
						fields: [
							{
								name: "bridgeStakeSeed",
								type: "u32",
							},
						],
					},
					{
						name: "Clone",
						fields: [
							{
								name: "poolIndex",
								type: "u8",
							},
							{
								name: "quantityIsInput",
								type: "bool",
							},
							{
								name: "quantityIsCollateral",
								type: "bool",
							},
						],
					},
					{
						name: "SanctumS",
						fields: [
							{
								name: "srcLstValueCalcAccs",
								type: "u8",
							},
							{
								name: "dstLstValueCalcAccs",
								type: "u8",
							},
							{
								name: "srcLstIndex",
								type: "u32",
							},
							{
								name: "dstLstIndex",
								type: "u32",
							},
						],
					},
					{
						name: "SanctumSAddLiquidity",
						fields: [
							{
								name: "lstValueCalcAccs",
								type: "u8",
							},
							{
								name: "lstIndex",
								type: "u32",
							},
						],
					},
					{
						name: "SanctumSRemoveLiquidity",
						fields: [
							{
								name: "lstValueCalcAccs",
								type: "u8",
							},
							{
								name: "lstIndex",
								type: "u32",
							},
						],
					},
					{ name: "RaydiumCP" },
					{
						name: "WhirlpoolSwapV2",
						fields: [
							{
								name: "aToB",
								type: "bool",
							},
							{
								name: "remainingAccountsInfo",
								type: {
									option: {
										defined: "RemainingAccountsInfo",
									},
								},
							},
						],
					},
					{ name: "OneIntro" },
					{ name: "PumpWrappedBuy" },
					{ name: "PumpWrappedSell" },
					{ name: "PerpsV2" },
					{ name: "PerpsV2AddLiquidity" },
					{ name: "PerpsV2RemoveLiquidity" },
					{ name: "MoonshotWrappedBuy" },
					{ name: "MoonshotWrappedSell" },
					{ name: "StabbleStableSwap" },
					{ name: "StabbleWeightedSwap" },
					{
						name: "Obric",
						fields: [
							{
								name: "xToY",
								type: "bool",
							},
						],
					},
					{ name: "FoxBuyFromEstimatedCost" },
					{
						name: "FoxClaimPartial",
						fields: [
							{
								name: "isY",
								type: "bool",
							},
						],
					},
					{
						name: "SolFi",
						fields: [
							{
								name: "isQuoteToBase",
								type: "bool",
							},
						],
					},
					{ name: "SolayerDelegateNoInit" },
					{ name: "SolayerUndelegateNoInit" },
					{
						name: "TokenMill",
						fields: [
							{
								name: "side",
								type: {
									defined: "Side",
								},
							},
						],
					},
					{ name: "DaosFunBuy" },
					{ name: "DaosFunSell" },
					{ name: "ZeroFi" },
					{ name: "StakeDexWithdrawWrappedSol" },
					{ name: "VirtualsBuy" },
					{ name: "VirtualsSell" },
					{
						name: "Perena",
						fields: [
							{
								name: "inIndex",
								type: "u8",
							},
							{
								name: "outIndex",
								type: "u8",
							},
						],
					},
					{ name: "PumpSwapBuy" },
					{ name: "PumpSwapSell" },
					{ name: "Gamma" },
					{
						name: "MeteoraDlmmSwapV2",
						fields: [
							{
								name: "remainingAccountsInfo",
								type: {
									defined: "RemainingAccountsInfo",
								},
							},
						],
					},
					{ name: "Woofi" },
					{ name: "MeteoraDammV2" },
					{ name: "MeteoraDynamicBondingCurveSwap" },
					{ name: "StabbleStableSwapV2" },
					{ name: "StabbleWeightedSwapV2" },
					{
						name: "RaydiumLaunchlabBuy",
						fields: [
							{
								name: "shareFeeRate",
								type: "u64",
							},
						],
					},
					{
						name: "RaydiumLaunchlabSell",
						fields: [
							{
								name: "shareFeeRate",
								type: "u64",
							},
						],
					},
					{ name: "BoopdotfunWrappedBuy" },
					{ name: "BoopdotfunWrappedSell" },
					{
						name: "Plasma",
						fields: [
							{
								name: "side",
								type: {
									defined: "Side",
								},
							},
						],
					},
					{
						name: "GoonFi",
						fields: [
							{
								name: "isBid",
								type: "bool",
							},
							{
								name: "blacklistBump",
								type: "u8",
							},
						],
					},
					{
						name: "HumidiFi",
						fields: [
							{
								name: "swapId",
								type: "u64",
							},
							{
								name: "isBaseToQuote",
								type: "bool",
							},
						],
					},
					{ name: "MeteoraDynamicBondingCurveSwapWithRemainingAccounts" },
					{
						name: "TesseraV",
						fields: [
							{
								name: "side",
								type: {
									defined: "Side",
								},
							},
						],
					},
					{ name: "PumpWrappedBuyV2" },
					{ name: "PumpWrappedSellV2" },
					{ name: "PumpSwapBuyV2" },
					{ name: "PumpSwapSellV2" },
					{
						name: "Heaven",
						fields: [
							{
								name: "aToB",
								type: "bool",
							},
						],
					},
					{
						name: "SolFiV2",
						fields: [
							{
								name: "isQuoteToBase",
								type: "bool",
							},
						],
					},
					{ name: "Aquifer" },
					{ name: "PumpWrappedBuyV3" },
					{ name: "PumpWrappedSellV3" },
					{ name: "PumpSwapBuyV3" },
					{ name: "PumpSwapSellV3" },
					{ name: "JupiterLendDeposit" },
					{ name: "JupiterLendRedeem" },
					{
						name: "DefiTuna",
						fields: [
							{
								name: "aToB",
								type: "bool",
							},
							{
								name: "remainingAccountsInfo",
								type: {
									option: {
										defined: "RemainingAccountsInfo",
									},
								},
							},
						],
					},
					{
						name: "AlphaQ",
						fields: [
							{
								name: "aToB",
								type: "bool",
							},
						],
					},
					{ name: "RaydiumV2" },
					{
						name: "SarosDlmm",
						fields: [
							{
								name: "swapForY",
								type: "bool",
							},
						],
					},
					{
						name: "Futarchy",
						fields: [
							{
								name: "side",
								type: {
									defined: "Side",
								},
							},
						],
					},
					{ name: "MeteoraDammV2WithRemainingAccounts" },
					{ name: "Obsidian" },
					{
						name: "WhaleStreet",
						fields: [
							{
								name: "side",
								type: {
									defined: "Side",
								},
							},
						],
					},
					{
						name: "DynamicV1",
						fields: [
							{
								name: "candidateSwaps",
								type: {
									vec: {
										defined: "CandidateSwap",
									},
								},
							},
							{
								name: "bestPosition",
								type: {
									option: "u8",
								},
							},
						],
					},
					{ name: "PumpWrappedBuyV4" },
					{ name: "PumpWrappedSellV4" },
					{ name: "CarrotIssue" },
					{ name: "CarrotRedeem" },
					{
						name: "Manifest",
						fields: [
							{
								name: "side",
								type: {
									defined: "Side",
								},
							},
						],
					},
					{
						name: "BisonFi",
						fields: [
							{
								name: "aToB",
								type: "bool",
							},
						],
					},
					{
						name: "HumidiFiV2",
						fields: [
							{
								name: "swapId",
								type: "u64",
							},
							{
								name: "isBaseToQuote",
								type: "bool",
							},
						],
					},
					{
						name: "PerenaStar",
						fields: [
							{
								name: "isMint",
								type: "bool",
							},
						],
					},
					{
						name: "JupiterRfqV2",
						fields: [
							{
								name: "side",
								type: {
									defined: "Side",
								},
							},
							{
								name: "fillData",
								type: "bytes",
							},
						],
					},
					{
						name: "GoonFiV2",
						fields: [
							{
								name: "isBid",
								type: "bool",
							},
						],
					},
					{
						name: "Scorch",
						fields: [
							{
								name: "swapId",
								type: "u128",
							},
						],
					},
					{
						name: "VaultLiquidUnstake",
						fields: [
							{
								name: "lstAmounts",
								type: {
									array: [
										"u64",
										5,
									],
								},
							},
							{
								name: "seed",
								type: "u64",
							},
						],
					},
					{ name: "XOrca" },
					{
						name: "Quantum",
						fields: [
							{
								name: "side",
								type: {
									defined: "Side",
								},
							},
						],
					},
					{
						name: "WhaleStreetV2",
						fields: [
							{
								name: "side",
								type: {
									defined: "Side",
								},
							},
							{
								name: "authAmountIn",
								type: "u64",
							},
							{
								name: "auth",
								type: "u64",
							},
						],
					},
					{
						name: "Riptide",
						fields: [
							{
								name: "amountIsTokenA",
								type: "bool",
							},
						],
					},
					{ name: "RunnerRodeo" },
					{
						name: "TaurusFi",
						fields: [
							{
								name: "isBaseIn",
								type: "bool",
							},
						],
					},
					{ name: "Omnipair" },
					{ name: "MSwap" },
					{
						name: "Hylo",
						fields: [
							{
								name: "swapType",
								type: {
									defined: "HyloSwapType",
								},
							},
						],
					},
					{ name: "VoltrDeposit" },
					{ name: "VoltrWithdraw" },
					{
						name: "SanctumSV2",
						fields: [
							{
								name: "srcLstValueCalcAccs",
								type: "u8",
							},
							{
								name: "dstLstValueCalcAccs",
								type: "u8",
							},
							{
								name: "srcLstIndex",
								type: "u32",
							},
							{
								name: "dstLstIndex",
								type: "u32",
							},
						],
					},
					{
						name: "LemmingsFi",
						fields: [
							{
								name: "isBaseIn",
								type: "bool",
							},
						],
					},
					{ name: "ScaleVmmBuy" },
					{ name: "ScaleVmmSell" },
					{ name: "ScaleAmmBuy" },
					{ name: "ScaleAmmSell" },
					{
						name: "BisonFiV2",
						fields: [
							{
								name: "aToB",
								type: "bool",
							},
						],
					},
					{ name: "Trends" },
					{ name: "HumaDeposit" },
					{ name: "HumaInstantWithdraw" },
					{
						name: "Kipseli",
						fields: [
							{
								name: "isBaseToQuote",
								type: "bool",
							},
						],
					},
					{
						name: "DynamicV2",
						fields: [
							{
								name: "candidateSwaps",
								type: {
									vec: {
										defined: "CandidateSwapWithBps",
									},
								},
							},
							{
								name: "maxSplitQuoteCalls",
								type: "u8",
							},
							{
								name: "maxSplitCandidates",
								type: "u8",
							},
						],
					},
					{ name: "PumpSwapBuyV3WithCashbackClaim" },
					{ name: "PumpSwapSellV3WithCashbackClaim" },
					{ name: "PumpWrappedBuyV4WithCashbackClaim" },
					{ name: "PumpWrappedSellV4WithCashbackClaim" },
					{
						name: "GoonFiV3",
						fields: [
							{
								name: "isBid",
								type: "bool",
							},
						],
					},
					{
						name: "PumpWrappedBuyV5",
						fields: [
							{
								name: "claimCashback",
								type: "bool",
							},
						],
					},
					{
						name: "PumpWrappedSellV5",
						fields: [
							{
								name: "claimCashback",
								type: "bool",
							},
						],
					},
					{ name: "ZeroFiSwapV2" },
					{
						name: "BisonFiPredict",
						fields: [
							{
								name: "side",
								type: {
									defined: "BisonFiPredictSide",
								},
							},
							{
								name: "isBuy",
								type: "bool",
							},
						],
					},
					{ name: "ByrealDynamicV3" },
					{
						name: "Flux",
						fields: [
							{
								name: "swapId",
								type: "u64",
							},
							{
								name: "baseToQuote",
								type: "bool",
							},
						],
					},
					{ name: "VaultLiquidSellLst" },
					{
						name: "VaultLiquidBuyLst",
						fields: [
							{
								name: "lstAmount",
								type: "u64",
							},
						],
					},
					{
						name: "KipseliV2",
						fields: [
							{
								name: "isBaseToQuote",
								type: "bool",
							},
						],
					},
					{
						name: "Deriverse",
						fields: [
							{
								name: "side",
								type: {
									defined: "Side",
								},
							},
							{
								name: "instrId",
								type: "u32",
							},
						],
					},
					{
						name: "Hadron",
						fields: [
							{
								name: "isX",
								type: "bool",
							},
						],
					},
					{ name: "BinaryFi" },
					{
						name: "Metric",
						fields: [
							{
								name: "zeroForOne",
								type: "bool",
							},
						],
					},
					{
						name: "JupiterLendDexSwap",
						fields: [
							{
								name: "swap0to1",
								type: "bool",
							},
						],
					},
					{
						name: "Gatorswap",
						fields: [
							{
								name: "baseToQuote",
								type: "bool",
							},
						],
					},
					{
						name: "Flint",
						fields: [
							{
								name: "isGlobal",
								type: "bool",
							},
							{
								name: "takerBuy",
								type: "bool",
							},
						],
					},
					{
						name: "Denali",
						fields: [
							{
								name: "baseToQuote",
								type: "bool",
							},
						],
					},
					{ name: "PerenaStarV2Deposit" },
					{
						name: "PerenaStarV2WithdrawFromExternal",
						fields: [
							{
								name: "externalLiquiditySource",
								type: "u8",
							},
						],
					},
					{
						name: "SanctumSols",
						fields: [
							{
								name: "swapType",
								type: {
									defined: "SanctumSolsSwapType",
								},
							},
						],
					},
					{
						name: "HyloV2",
						fields: [
							{
								name: "swapType",
								type: {
									defined: "HyloSwapType",
								},
							},
						],
					},
					{ name: "SanctumPamm" },
					{
						name: "Archer",
						fields: [
							{
								name: "side",
								type: {
									defined: "Side",
								},
							},
						],
					},
					{ name: "TrenchWrappedBuy" },
					{ name: "TrenchWrappedSell" },
					{
						name: "BisonFiMarketBacked",
						fields: [
							{
								name: "aToB",
								type: "bool",
							},
						],
					},
					{
						name: "TesseraVV2",
						fields: [
							{
								name: "side",
								type: {
									defined: "Side",
								},
							},
						],
					},
					{ name: "Stableswap" },
					{ name: "BinaryFiV2" },
					{
						name: "KipseliV3",
						fields: [
							{
								name: "isBaseToQuote",
								type: "bool",
							},
						],
					},
					{
						name: "PerenaStarV2TrancheDeposit",
						fields: [
							{
								name: "kind",
								type: {
									defined: "PerenaTrancheKind",
								},
							},
						],
					},
					{
						name: "PerenaStarV2TrancheWithdrawFromExternal",
						fields: [
							{
								name: "kind",
								type: {
									defined: "PerenaTrancheKind",
								},
							},
							{
								name: "externalLiquiditySource",
								type: {
									option: "u8",
								},
							},
						],
					},
					{
						name: "Quay",
						fields: [
							{
								name: "sellBase",
								type: "bool",
							},
						],
					},
					{
						name: "HumidiFiRouter",
						fields: [
							{
								name: "claimedMs",
								type: "u64",
							},
							{
								name: "seedRng",
								type: {
									array: [
										"u8",
										32,
									],
								},
							},
							{
								name: "token",
								type: {
									array: [
										"u8",
										16,
									],
								},
							},
							{
								name: "isBaseToQuote",
								type: "bool",
							},
						],
					},
					{
						name: "HumidiFiRouterV2",
						fields: [
							{
								name: "routerId",
								type: "u64",
							},
							{
								name: "claimedMs",
								type: "u64",
							},
							{
								name: "seedRng",
								type: {
									array: [
										"u8",
										32,
									],
								},
							},
							{
								name: "token",
								type: {
									array: [
										"u8",
										16,
									],
								},
							},
							{
								name: "isBaseToQuote",
								type: "bool",
							},
						],
					},
					{
						name: "PumpWrappedBuyV6",
						fields: [
							{
								name: "claimCashback",
								type: "bool",
							},
							{
								name: "allowPartialFill",
								type: "bool",
							},
						],
					},
					{ name: "HyloRouter" },
					{
						name: "Memefun",
						fields: [
							{
								name: "quoteToBase",
								type: "bool",
							},
						],
					},
					{
						name: "HumidiFiRouterV3",
						fields: [
							{
								name: "routerId",
								type: "u64",
							},
							{
								name: "generation",
								type: "u64",
							},
							{
								name: "minted",
								type: "u64",
							},
							{
								name: "expiry",
								type: "u64",
							},
							{
								name: "seedRng",
								type: {
									array: [
										"u8",
										32,
									],
								},
							},
							{
								name: "token",
								type: {
									array: [
										"u8",
										16,
									],
								},
							},
							{
								name: "isBaseToQuote",
								type: "bool",
							},
						],
					},
					{
						name: "PumpWrappedBuyV7",
						fields: [
							{
								name: "allowPartialFill",
								type: "bool",
							},
							{
								name: "closeUserVolumeAccumulator",
								type: "bool",
							},
						],
					},
					{
						name: "PumpWrappedSellV6",
						fields: [
							{
								name: "closeUserVolumeAccumulator",
								type: "bool",
							},
						],
					},
					{
						name: "PumpSwapBuyV4",
						fields: [
							{
								name: "closeUserVolumeAccumulator",
								type: "bool",
							},
						],
					},
					{
						name: "PumpSwapSellV4",
						fields: [
							{
								name: "closeUserVolumeAccumulator",
								type: "bool",
							},
						],
					},
					{ name: "ZeroFiSwapV3" },
					{
						name: "DenaliV2",
						fields: [
							{
								name: "baseToQuote",
								type: "bool",
							},
						],
					},
					{
						name: "QuantumV2",
						fields: [
							{
								name: "side",
								type: {
									defined: "Side",
								},
							},
						],
					},
					{ name: "DrFraudsworthSolBuy" },
					{
						name: "DrFraudsworthSolSell",
						fields: [
							{
								name: "isZig",
								type: "bool",
							},
						],
					},
					{ name: "DrFraudsworthSplBuy" },
					{ name: "DrFraudsworthSplSell" },
					{ name: "DrFraudsworthVaultConvert" },
					{
						name: "BisonFiMarketBackedV2",
						fields: [
							{
								name: "aToB",
								type: "bool",
							},
						],
					},
					{
						name: "GoonFiV4",
						fields: [
							{
								name: "isBid",
								type: "bool",
							},
						],
					},
					{
						name: "BisonFiMarketBackedV3",
						fields: [
							{
								name: "aToB",
								type: "bool",
							},
						],
					},
					{
						name: "KipseliV4",
						fields: [
							{
								name: "isBaseToQuote",
								type: "bool",
							},
						],
					},
					{
						name: "ScorchV2",
						fields: [
							{
								name: "swapId",
								type: "u128",
							},
						],
					},
					{
						name: "TesseraVV3",
						fields: [
							{
								name: "side",
								type: {
									defined: "Side",
								},
							},
						],
					},
					{
						name: "QuantumV3",
						fields: [
							{
								name: "side",
								type: {
									defined: "Side",
								},
							},
						],
					},
					{
						name: "MeteoraDlmmPro",
						fields: [
							{
								name: "remainingAccountsInfo",
								type: {
									defined: "RemainingAccountsInfo",
								},
							},
						],
					},
					{ name: "HyloRouterV2" },
					{ name: "BinaryFiV3" },
					{
						name: "HadronV2",
						fields: [
							{
								name: "isX",
								type: "bool",
							},
						],
					},
					{ name: "ObsidianV2" },
					{
						name: "RiptideV2",
						fields: [
							{
								name: "amountIsTokenA",
								type: "bool",
							},
						],
					},
					{ name: "BinaryFiV4" },
					{ name: "LendReferralDepositUnderlying" },
					{ name: "LendReferralRedeemToUnderlying" },
					{ name: "LendReferralDepositFToken" },
					{ name: "LendReferralRedeemToFToken" },
					{ name: "RiseBuy" },
					{ name: "RiseSell" },
					{ name: "RiseLaunchBuy" },
					{ name: "RiseLaunchSell" },
					{
						name: "SendfunLaunchpad",
						fields: [
							{
								name: "isBuy",
								type: "bool",
							},
						],
					},
					{
						name: "SendfunDex",
						fields: [
							{
								name: "isBuy",
								type: "bool",
							},
						],
					},
					{
						name: "HumidiFiRouterToken",
						fields: [
							{
								name: "routerId",
								type: "u32",
							},
							{
								name: "generation",
								type: "u32",
							},
							{
								name: "minted",
								type: "u64",
							},
							{
								name: "ttl",
								type: "u16",
							},
							{
								name: "nonce",
								type: "u64",
							},
							{
								name: "flags",
								type: "u8",
							},
							{
								name: "token",
								type: {
									array: [
										"u8",
										32,
									],
								},
							},
							{
								name: "isBaseToQuote",
								type: "bool",
							},
						],
					},
					{ name: "ZeroFiSwapV4" },
					{
						name: "Magpi",
						fields: [
							{
								name: "buyBase",
								type: "bool",
							},
						],
					},
				],
			},
		},
		{
			name: "PerenaTrancheKind",
			type: {
				kind: "enum",
				variants: [
					{ name: "Junior" },
					{ name: "Senior" },
				],
			},
		},
		{
			name: "CandidateSwapWithBps",
			type: {
				kind: "struct",
				fields: [
					{
						name: "candidateSwap",
						type: {
							defined: "CandidateSwap",
						},
					},
					{
						name: "bps",
						type: "u32",
					},
				],
			},
		},
		{
			name: "CandidateSwap",
			type: {
				kind: "enum",
				variants: [
					{
						name: "HumidiFi",
						fields: [
							{
								name: "swapId",
								type: "u64",
							},
							{
								name: "isBaseToQuote",
								type: "bool",
							},
						],
					},
					{
						name: "TesseraV",
						fields: [
							{
								name: "side",
								type: {
									defined: "Side",
								},
							},
						],
					},
					{
						name: "HumidiFiV2",
						fields: [
							{
								name: "swapId",
								type: "u64",
							},
							{
								name: "isBaseToQuote",
								type: "bool",
							},
						],
					},
					{ name: "RaydiumV2" },
					{ name: "RaydiumClmm" },
					{
						name: "Whirlpool",
						fields: [
							{
								name: "aToB",
								type: "bool",
							},
						],
					},
					{ name: "ZeroFi" },
					{
						name: "BisonFiV2",
						fields: [
							{
								name: "aToB",
								type: "bool",
							},
						],
					},
					{
						name: "GoonFiV2",
						fields: [
							{
								name: "isBid",
								type: "bool",
							},
						],
					},
					{
						name: "GoonFiV3",
						fields: [
							{
								name: "isBid",
								type: "bool",
							},
						],
					},
					{
						name: "WhirlpoolV2",
						fields: [
							{
								name: "aToB",
								type: "bool",
							},
							{
								name: "remainingAccountsInfo",
								type: {
									option: {
										defined: "RemainingAccountsInfo",
									},
								},
							},
						],
					},
					{ name: "ZeroFiSwapV2" },
					{
						name: "BisonFiMarketBacked",
						fields: [
							{
								name: "aToB",
								type: "bool",
							},
						],
					},
					{ name: "RaydiumClmmV2" },
					{
						name: "TesseraVV2",
						fields: [
							{
								name: "side",
								type: {
									defined: "Side",
								},
							},
						],
					},
					{
						name: "HumidiFiRouter",
						fields: [
							{
								name: "claimedMs",
								type: "u64",
							},
							{
								name: "seedRng",
								type: {
									array: [
										"u8",
										32,
									],
								},
							},
							{
								name: "token",
								type: {
									array: [
										"u8",
										16,
									],
								},
							},
							{
								name: "isBaseToQuote",
								type: "bool",
							},
						],
					},
					{
						name: "HumidiFiRouterV2",
						fields: [
							{
								name: "routerId",
								type: "u64",
							},
							{
								name: "claimedMs",
								type: "u64",
							},
							{
								name: "seedRng",
								type: {
									array: [
										"u8",
										32,
									],
								},
							},
							{
								name: "token",
								type: {
									array: [
										"u8",
										16,
									],
								},
							},
							{
								name: "isBaseToQuote",
								type: "bool",
							},
						],
					},
					{
						name: "HumidiFiRouterV3",
						fields: [
							{
								name: "routerId",
								type: "u64",
							},
							{
								name: "generation",
								type: "u64",
							},
							{
								name: "minted",
								type: "u64",
							},
							{
								name: "expiry",
								type: "u64",
							},
							{
								name: "seedRng",
								type: {
									array: [
										"u8",
										32,
									],
								},
							},
							{
								name: "token",
								type: {
									array: [
										"u8",
										16,
									],
								},
							},
							{
								name: "isBaseToQuote",
								type: "bool",
							},
						],
					},
					{ name: "ZeroFiSwapV3" },
					{
						name: "BisonFiMarketBackedV2",
						fields: [
							{
								name: "aToB",
								type: "bool",
							},
						],
					},
					{
						name: "GoonFiV4",
						fields: [
							{
								name: "isBid",
								type: "bool",
							},
						],
					},
					{
						name: "BisonFiMarketBackedV3",
						fields: [
							{
								name: "aToB",
								type: "bool",
							},
						],
					},
					{
						name: "TesseraVV3",
						fields: [
							{
								name: "side",
								type: {
									defined: "Side",
								},
							},
						],
					},
					{
						name: "ScorchV2",
						fields: [
							{
								name: "swapId",
								type: "u128",
							},
						],
					},
					{
						name: "HumidiFiRouterToken",
						fields: [
							{
								name: "routerId",
								type: "u32",
							},
							{
								name: "generation",
								type: "u32",
							},
							{
								name: "minted",
								type: "u64",
							},
							{
								name: "ttl",
								type: "u16",
							},
							{
								name: "nonce",
								type: "u64",
							},
							{
								name: "flags",
								type: "u8",
							},
							{
								name: "token",
								type: {
									array: [
										"u8",
										32,
									],
								},
							},
							{
								name: "isBaseToQuote",
								type: "bool",
							},
						],
					},
					{ name: "ZeroFiSwapV4" },
					{
						name: "Manifest",
						fields: [
							{
								name: "side",
								type: {
									defined: "Side",
								},
							},
						],
					},
				],
			},
		},
		{
			name: "SanctumSolsSwapType",
			type: {
				kind: "enum",
				variants: [
					{ name: "Mint" },
					{ name: "Claim" },
					{ name: "ClaimHolding" },
				],
			},
		},
		{
			name: "HyloSwapType",
			type: {
				kind: "enum",
				variants: [
					{ name: "MintStable" },
					{ name: "RedeemStable" },
					{ name: "MintLever" },
					{ name: "RedeemLever" },
					{ name: "SwapStableToLever" },
					{ name: "SwapLeverToStable" },
					{ name: "StabilityPoolDeposit" },
					{ name: "StabilityPoolWithdraw" },
				],
			},
		},
		{
			name: "SwapEvent",
			type: {
				kind: "struct",
				fields: [
					{
						name: "amm",
						type: "publicKey",
					},
					{
						name: "inputMint",
						type: "publicKey",
					},
					{
						name: "inputAmount",
						type: "u64",
					},
					{
						name: "outputMint",
						type: "publicKey",
					},
					{
						name: "outputAmount",
						type: "u64",
					},
				],
			},
		},
		{
			name: "SwapEventV2",
			type: {
				kind: "struct",
				fields: [
					{
						name: "inputMint",
						type: "publicKey",
					},
					{
						name: "inputAmount",
						type: "u64",
					},
					{
						name: "outputMint",
						type: "publicKey",
					},
					{
						name: "outputAmount",
						type: "u64",
					},
					{
						name: "amm",
						type: "publicKey",
					},
				],
			},
		},
		{
			name: "SwapsEvent",
			type: {
				kind: "struct",
				fields: [
					{
						name: "swapEvents",
						type: {
							vec: {
								defined: "SwapEventV2",
							},
						},
					},
				],
			},
		},
		{
			name: "TokenLedger",
			type: {
				kind: "struct",
				fields: [
					{
						name: "tokenAccount",
						type: "publicKey",
					},
					{
						name: "amount",
						type: "u64",
					},
				],
			},
		},
		{
			name: "BestSwapOutAmountViolation",
			type: {
				kind: "struct",
				fields: [
					{
						name: "expectedOutAmount",
						type: "u64",
					},
					{
						name: "outAmount",
						type: "u64",
					},
				],
			},
		},
		{
			name: "CandidateSwapResult",
			type: {
				kind: "enum",
				variants: [
					{
						name: "OutAmount",
						fields: [
							"u64",
						],
					},
					{
						name: "ProgramError",
						fields: [
							"u64",
						],
					},
				],
			},
		},
		{
			name: "CandidateSwapResults",
			type: {
				kind: "struct",
				fields: [
					{
						name: "results",
						type: {
							vec: {
								defined: "CandidateSwapResult",
							},
						},
					},
				],
			},
		},
		{
			name: "CandidateSwapQuoteError",
			type: {
				kind: "struct",
				fields: [
					{
						name: "candidateIndex",
						type: "u64",
					},
					{
						name: "inAmount",
						type: "u64",
					},
					{
						name: "errorCode",
						type: "u64",
					},
				],
			},
		},
		{
			name: "HopSlippage",
			type: {
				kind: "struct",
				fields: [
					{
						name: "quotedOutAmount",
						type: "u64",
					},
					{
						name: "slippageBps",
						type: "u16",
					},
				],
			},
		},
	],
	events: [
		{
			name: "FeeEvent",
			fields: [
				{
					name: "account",
					type: "publicKey",
					index: false,
				},
				{
					name: "mint",
					type: "publicKey",
					index: false,
				},
				{
					name: "amount",
					type: "u64",
					index: false,
				},
			],
		},
		{
			name: "SwapEvent",
			fields: [
				{
					name: "amm",
					type: "publicKey",
					index: false,
				},
				{
					name: "inputMint",
					type: "publicKey",
					index: false,
				},
				{
					name: "inputAmount",
					type: "u64",
					index: false,
				},
				{
					name: "outputMint",
					type: "publicKey",
					index: false,
				},
				{
					name: "outputAmount",
					type: "u64",
					index: false,
				},
			],
		},
		{
			name: "SwapsEvent",
			fields: [
				{
					name: "swapEvents",
					type: {
						vec: {
							defined: "SwapEventV2",
						},
					},
					index: false,
				},
			],
		},
		{
			name: "CandidateSwapResults",
			fields: [
				{
					name: "results",
					type: {
						vec: {
							defined: "CandidateSwapResult",
						},
					},
					index: false,
				},
			],
		},
		{
			name: "CandidateSwapQuoteError",
			fields: [
				{
					name: "candidateIndex",
					type: "u64",
					index: false,
				},
				{
					name: "inAmount",
					type: "u64",
					index: false,
				},
				{
					name: "errorCode",
					type: "u64",
					index: false,
				},
			],
		},
		{
			name: "BestSwapOutAmountViolation",
			fields: [
				{
					name: "expectedOutAmount",
					type: "u64",
					index: false,
				},
				{
					name: "outAmount",
					type: "u64",
					index: false,
				},
			],
		},
	],
	errors: [
		{
			code: 6000,
			name: "EmptyRoute",
			msg: "Empty route",
		},
		{
			code: 6001,
			name: "SlippageToleranceExceeded",
			msg: "Slippage tolerance exceeded",
		},
		{
			code: 6002,
			name: "InvalidCalculation",
			msg: "Invalid calculation",
		},
		{
			code: 6003,
			name: "MissingPlatformFeeAccount",
			msg: "Missing platform fee account",
		},
		{
			code: 6004,
			name: "InvalidSlippage",
			msg: "Invalid slippage",
		},
		{
			code: 6005,
			name: "NotEnoughPercent",
			msg: "Not enough percent to 100",
		},
		{
			code: 6006,
			name: "InvalidInputIndex",
			msg: "Token input index is invalid",
		},
		{
			code: 6007,
			name: "InvalidOutputIndex",
			msg: "Token output index is invalid",
		},
		{
			code: 6008,
			name: "NotEnoughAccountKeys",
			msg: "Not Enough Account keys",
		},
		{
			code: 6009,
			name: "NonZeroMinimumOutAmountNotSupported",
			msg: "Non zero minimum out amount not supported",
		},
		{
			code: 6010,
			name: "InvalidRoutePlan",
			msg: "Invalid route plan",
		},
		{
			code: 6011,
			name: "InvalidReferralAuthority",
			msg: "Invalid referral authority",
		},
		{
			code: 6012,
			name: "LedgerTokenAccountDoesNotMatch",
			msg: "Token account doesn't match the ledger",
		},
		{
			code: 6013,
			name: "InvalidTokenLedger",
			msg: "Invalid token ledger",
		},
		{
			code: 6014,
			name: "IncorrectTokenProgramID",
			msg: "Token program ID is invalid",
		},
		{
			code: 6015,
			name: "TokenProgramNotProvided",
			msg: "Token program not provided",
		},
		{
			code: 6016,
			name: "SwapNotSupported",
			msg: "Swap not supported",
		},
		{
			code: 6017,
			name: "ExactOutAmountNotMatched",
			msg: "Exact out amount doesn't match",
		},
		{
			code: 6018,
			name: "SourceAndDestinationMintCannotBeTheSame",
			msg: "Source mint and destination mint cannot the same",
		},
		{
			code: 6019,
			name: "InvalidMint",
			msg: "Invalid mint",
		},
		{
			code: 6020,
			name: "InvalidProgramAuthority",
			msg: "Invalid program authority",
		},
		{
			code: 6021,
			name: "InvalidOutputTokenAccount",
			msg: "Invalid output token account",
		},
		{
			code: 6022,
			name: "InvalidFeeWallet",
			msg: "Invalid fee wallet",
		},
		{
			code: 6023,
			name: "InvalidAuthority",
			msg: "Invalid authority",
		},
		{
			code: 6024,
			name: "InsufficientFunds",
			msg: "Insufficient funds",
		},
		{
			code: 6025,
			name: "InvalidTokenAccount",
			msg: "Invalid token account",
		},
		{
			code: 6026,
			name: "BondingCurveAlreadyCompleted",
			msg: "Bonding curve already completed",
		},
		{
			code: 6027,
			name: "IncorrectSwapProgramId",
			msg: "Swap program ID is invalid",
		},
	],
};
