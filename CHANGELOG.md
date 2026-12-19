# Changelog

All notable changes to this package are documented in this file. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this package follows [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [2.9.0] - 2026-12-19

### Added

- `"deepgram"` in `TTS_PROVIDERS` and `TTSProvider`, for Deepgram Flux TTS on pipeline assistants: `model: "flux-tts"`, with the voice in `voice_id`. Dutch voices: `flux-sanne-nl` (the default), `flux-anouk-nl`, `flux-fleur-nl`, `flux-irene-nl`, `flux-monique-nl`, `flux-yvonne-nl`, `flux-bram-nl`, `flux-luuk-nl` and `flux-ruben-nl`. Flemish voices: `flux-lotte-nl`, `flux-veerle-nl`, `flux-dirk-nl` and `flux-niels-nl`. The voice decides the language, so `language` is not needed. Audio is generated on Deepgram's EU endpoint. It runs on platform keys or on your own Deepgram key, the same `deepgram_secret_id` as Deepgram speech-to-text, so `BYOKProvider` and `BYOKKeys` need no change. See https://doc.voicedock.ai/docs/core-concepts/assistants#deepgram-flux-tts.

## [2.8.0] - 2026-12-17

### Added

- `"kugelaudio"` and `"gradium"` in `TTS_PROVIDERS` / `TTSProvider` and `STT_PROVIDERS` / `STTProvider`. KugelAudio: `model: "kugel-3.5"` for voices (numeric `voice_id` as a string, `language` for text normalisation, default `nl`) and `model: "kugel-ear-1"` for speech-to-text, on KugelAudio's EU endpoint. Gradium: `model: "default"` for speech-to-text and voices; VoiceDock connects to Gradium's EU endpoint, but Gradium does not guarantee EU-only processing. See https://doc.voicedock.ai/docs/core-concepts/assistants#kugelaudio-voices.
- `"kugelaudio"` and `"gradium"` in `BYOKProvider`, and `kugelaudio_secret_id` / `gradium_secret_id` in `BYOKKeys`. One key per provider covers both speech-to-text and voices.

## [2.7.0] - 2026-12-17

### Added

- `"mistral"` in `TTS_PROVIDERS` and `TTSProvider`, for Mistral Voxtral TTS: `model: "voxtral-mini-tts-3"`, with the voice in `voice_id` (for example `voice_3145`, a Dutch voice). See https://doc.voicedock.ai/docs/core-concepts/assistants#mistral-voxtral-tts.

### Changed

- Model names are plain strings, so the models added to the platform since 2.6.0 need no type change: `voxtral-mini-transcribe-realtime-3` under `stt_config`, `voxtral-mini-transcribe-3` in `postcall_stt_config`, and `gpt-6.2-sol` in `postcall_llm_config`. `gpt-5`, `gpt-5-mini` and `gpt-5-nano` are no longer accepted by the platform.

## [2.6.0] - 2026-12-09

### Added

- `speech_config.noise_cancellation` (`NoiseCancellation`), for VoiceDock Noise Cancelling (beta): cleans the caller's audio before the assistant hears it, on pipeline and speech-to-speech assistants. `mode` is `"voice_focus"` (the default), `"voice_focus_light"`, `"noise_only"` or `"light"` (`NoiseCancellationMode`), `strength` runs from 0 to 1. Off unless you set `enabled: true`. See https://doc.voicedock.ai/docs/features/noise-cancelling.
- `speech_config.vad` (`SpeechVad`), the voice activity detection of a pipeline assistant: `activation_threshold`, `min_speech_duration`, `min_silence_duration`, the `detector` (`"auto"`, `"standard"` or `"noise_cancelling"`) and its fine-tuning under `noise_cancelling`.
- `fallback_destination` on `PhoneNumber` and `PhoneNumberUpdateParams`: the number a call is forwarded to when the assistant cannot take it. Pass `null` to `numbers.update()` to turn it off.
- `AssistantRequestResponse` and `AssistantConfigOverride`, the answer your server may give to an `assistant-request` webhook, including `destination` to forward the call to a person instead of starting an assistant.
- `calls.deleteRecording()`, to permanently delete the recording of one call. The transcript, summary and analysis results stay. Returns `CallRecordingDeleteResponse`.
- On `llm_config.delegation` (`LLMDelegation`), for GPT-Live assistants: `mode` (`"responses"` or `"client"`), `reasoning_effort`, `service_tier`, `verbosity`, `parallel_tool_calls` and `max_output_tokens`.
- Seventeen GPT-Live voices in `OpenAILiveVoice`: `quartz`, `ripple`, `willow`, `gleam`, `meridian`, `bossa`, `tempo`, `delta`, `nuri`, `juni`, `flitz`, `brise`, `sillage`, `nira`, `harema`, `shida` and `noeul`.

### Changed

- Model names are plain strings, so the models added to the platform since 2.5.0 need no type change: `gpt-live-1.1`, `gemini-4-live`, `gemini-3.8-flash`, the GPT-6 models, `scribe_v3_live` and the Gemini 3.8 Flash voices (`gemini-3.8-flash-tts`, `gemini-3.8-flash-lite-tts`).

### Deprecated

- `"voicedock"` in `TTSProvider`. The VoiceDock voice (beta) has been discontinued on the platform; choose another voice, or a model that speaks for itself. The value will be removed from the type in the next major version.

## [2.5.0] - 2026-10-22

### Added

- `"elevenlabs_realtime"` in `REALTIME_LLM_PROVIDERS` and `LLMProvider`, for ElevenLabs Realtime: speech recognition, the conversation and an ElevenLabs voice behind one connection. Models are `eleven_realtime_v1_max` (the default) and `eleven_realtime_v1_mini`. See https://doc.voicedock.ai/docs/integrations/elevenlabs-realtime-integration.
- `ElevenLabsRealtimeVoice`: on this provider `llm_config.voice` takes any voice id from your ElevenLabs voice library, or a named voice such as `"brian"` (the default).
- `eagerness` on `llm_config.turn_detection` (`ElevenLabsRealtimeTurnDetection`): `"low"`, `"medium"` (the default) or `"high"`, for how soon an ElevenLabs Realtime assistant decides the caller has finished.

### Changed

- `LLMConfig.turn_detection` is now `XAITurnDetection & ElevenLabsRealtimeTurnDetection`. Code that reads or sets the xAI fields keeps compiling.

## [2.4.0] - 2026-10-19

### Added

- `client.arena`, to test an assistant with real phone calls. A test caller with a persona and a goal calls your number, and after the call every criterion of the test case gets a verdict with its evidence. Suites with `listSuites()`, `createSuite()`, `getSuite()` and `deleteSuite()`; test cases with `listCases()`, `saveCase()`, `getCase()` and `updateCaseStatus()`; runs with `listRuns()`, `startRun()`, `getRun()` and `cancelRun()`; and `getCatalog()` for the personas, audio profiles, timeline events, channels, criterion kinds and metrics. Saving a case with an unchanged definition returns the latest version instead of creating a new one. Test calls are real calls and are billed as such, on both legs. Arena is in beta and available on every account; if it has been switched off for your organization, these methods throw an `ApiRequestError` with status `403`. See https://doc.voicedock.ai/docs/features/arena.
- `arena.getSchedule()`, `arena.saveSchedule()` and `arena.deleteSchedule()`, to run the active cases of a suite with a routine: daily or weekly within a time window, and optionally also after the configuration of the assistant changed or after a platform release. A routine is off until you enable it and always has a monthly budget; at the budget it pauses.
- `arena.getTrend()`, with the pass rates per case and criterion over the latest runs and the open regressions.
- `trigger: "ci"` on `arena.startRun()`, to mark a run started from your CI so the trend can tell it apart.
- `ArenaEventPayload`, the events of a routine: `arena.run.completed`, `arena.regression.detected`, `arena.regression.resolved` and `arena.schedule.paused`. Each event has an `id` that stays the same on every delivery, so you can drop duplicates. Arena events are not part of `WebhookPayload`, so existing webhook handlers keep compiling.
- `Webhooks.verify()` takes an optional type argument for the payload, such as `Webhooks.verify<ArenaEventPayload>()` or `Webhooks.verify<WebhookPayload | ArenaEventPayload>()` on an endpoint that receives both. Without it, it returns `WebhookPayload` as before.
- `arena` on `WebhookCallInfo`. On the tested assistant, the webhooks of a test call name the attempt, run, case and suite, so you can keep test calls out of your own systems.
- `eot_threshold` and `eager_eot_threshold` on `STTConfig`, for Deepgram Flux Multilingual (`stt_config.model: "flux-general-multi"`), speech recognition that decides itself when the caller is done. Model names are plain strings, so `flux-general-multi` and `grok-voice-3.0` need no type change.
- New exported types: `ArenaAttempt`, `ArenaAttemptRecordings`, `ArenaCase`, `ArenaCaseListParams`, `ArenaCaseSaveParams`, `ArenaCatalog`, `ArenaCriterion`, `ArenaCriterionKind`, `ArenaEntity`, `ArenaEventData`, `ArenaEventPayload`, `ArenaEventType`, `ArenaMetric`, `ArenaRegression`, `ArenaRun`, `ArenaRunEstimate`, `ArenaRunStartParams`, `ArenaSchedule`, `ArenaScheduleSaveParams`, `ArenaSuite`, `ArenaSuiteCreateParams`, `ArenaTimelineEvent`, `ArenaToolMode`, `ArenaTrend`, `ArenaTrendCell`, `ArenaTrendParams`, `ArenaVerdict`, `ArenaVoidReason` and `WebhookCallArena`.

## [2.3.1] - 2026-10-18

### Removed

- A built-in tool type that 2.3.0 added to `LLMConfig.tools` by mistake. It is not available on VoiceDock accounts. To send a text message from a call, use a webhook tool (`ToolDefinition`) that calls your own SMS provider.

## [2.3.0] - 2026-10-15

### Added

- `numbers.getWhatsapp()`, `numbers.updateWhatsapp()` and `numbers.deleteWhatsapp()`, to manage WhatsApp calling on a number: WhatsApp users call your number from the chat with your business and your assistant answers. `updateWhatsapp()` sends the SIP password Meta generated for the number; it is write-only and never returned. Changes are applied in the background, so the result has status `pending` or `disabling`, and `getWhatsapp()` shows when the number is `active` or `off`. See https://doc.voicedock.ai/docs/integrations/whatsapp-calling.
- `channel` on `Call` and on `WebhookCallInfo`, which says how a call came in: `phone`, `whatsapp` or `web`. On `Call` it is `null` for calls from before October 2026.
- New exported types: `CallChannel`, `NumberWhatsapp`, `NumberWhatsappErrorCode`, `NumberWhatsappStatus` and `NumberWhatsappUpdateParams`.

## [2.2.0] - 2026-10-02

### Added

- `voicedock` as a `TTSProvider`: VoiceDock's own voice, in beta. It runs on VoiceDock's own servers in the EU and needs no key. Use it with `voice_id: "voicedock"` and `model: "voicedock-1"`.

### Changed

- The description of `TTSConfig.model` names every provider that uses it. The type itself is unchanged.

## [2.1.0] - 2026-09-30

### Added

- `client.mcpServers` with `list`, `create`, `get`, `update`, `delete` and `test`, to manage the MCP servers whose tools your assistants use during a call. Header values are write-only and never returned; `header_names` shows which are set.
- `McpToolDefinition`, to attach an MCP server to an assistant with a tool of type `mcp` in `llm_config.tools`, naming the tools it may use in `allowed_tools`.
- New exported types: `McpServer`, `McpServerCreateParams`, `McpServerUpdateParams`, `McpServerTestParams`, `McpServerTestResult`, `McpServerTool`, `McpServerTransport` and `McpToolDefinition`.
- `SpeechConfig.end_call_phrases`: the sentences after which the platform ends the call itself.

### Changed

- `LLMConfig.tools` accepts `McpToolDefinition` next to `ToolDefinition`.
- The descriptions of `similarity_boost`, `use_speaker_boost`, `speed` and `style` on `TTSConfig` state that the API refuses them on `eleven_v3`, `eleven_v4` and `eleven_v4_turbo`. The type itself is unchanged.

## [2.0.0] - 2026-09-18

This release contains breaking changes. See Changed and Removed.

### Added

- `client.workflows` with `list`, `create`, `get`, `update` and `delete`, and types for workflow definitions.
- `workflow_id` on the phone number create and update parameters. On update, `null` detaches a workflow.
- `client.organizations.update()` to set an organization's retention periods.
- The `google` and `xai` text-to-speech providers and the `google_realtime` LLM provider in the type definitions.
- New exported types: `OrganizationChild`, `OrganizationCreated`, `OrganizationRetention` and `OrganizationUpdateParams`.
- `byok.saveConfig()` to save provider-specific settings for a BYOK provider.
- `organizations.get()` accepts `include_children` to return the child organizations.
- `speech_config` and `analysis_plan` on the assistant create and update parameters, and `notification_emails` and `recording_consent` on the update parameters. `Assistant` includes all four.
- `max_completion_tokens`, `delegation` and `turn_detection` on `LLMConfig`, and `speaking_rate` on `TTSConfig`.
- The `google` text LLM and speech-to-text providers, and the `openai_live` realtime LLM provider with its voices.
- `call_type` on usage logs.
- `end_reason`, `started_at` and `ended_at` on webhook payloads, and `id` on the webhook phone number.
- `body` and `details` on `ApiRequestError`.
- New exported types: `BYOKConfig`, `BYOKConfigParams`, `CampaignUpdateStatus`, `DomainRecord`, `EndCallToolTemplateConfig`, `FunctionToolTemplateConfig`, `LLMDelegation`, `OpenAILiveVoice`, `OrganizationGetParams`, `RecordingConsent`, `ResendDomain`, `ResendDomainList`, `ResendDomainSyncParams`, `SipTrunkTransport`, `SpeechConfig`, `ToolTemplateType`, `TransferCallToolTemplateConfig`, `TransferDestination` and `XAITurnDetection`.

### Changed

- `Organization` matches the response of `GET /organizations`.
- `organizations.create()` returns `OrganizationCreated`, which includes the API key issued for the new organization.
- `OrganizationCreateParams` drops `email` and adds `parent_org_id`.
- The package exports separate type definitions for `import` and `require`, so ESM projects resolve the ESM types.
- The `User-Agent` header reports the installed package version.
- `sipTrunks.create()` sends `name`, `provider` and `address`, plus the optional `auth_username`, `auth_password` and `transport`. `SipTrunk` includes `address`, `transport` and `is_active`.
- Tool templates use `tool_type` and `tool_config`. `ToolTemplate` and `ToolTemplateCreateParams` are discriminated on `tool_type`.
- Creating an analysis template requires `system_prompt`, `user_prompt` and `schema`.
- `domains.create()` takes `domain_name` and `domains.syncResendDomain()` takes `resendDomainId`. `get()`, `create()`, `verify()`, `refresh()` and `syncResendDomain()` return the domain itself, and `get()` returns `null` when no domain is configured. `listResendDomains()` returns `{ domains, selected_domain_id }`.
- `campaigns.create()` requires `schedule_start_time`, `schedule_end_time` and `timezone`. `CampaignStatus` includes `cancelled`, and a campaign update cannot set `completed`.
- `campaigns.listLeads()` returns the leads as an array.
- `LeadStatus` includes `skipped` instead of `no_answer`, and `CampaignLead` includes `attempts` and `last_attempt_at`.
- `BYOKProvider` includes `inworld`, `google` and `google_vertex`.
- `Call.caller_phone` and `Call.assistant_phone` can be `null`, `Call.direction` can be `web`, and transcript messages can have the `system` role.
- `Assistant.tts_config` is `null` for realtime assistants, and `AnalysisPlan` matches the analysis options.
- `phone_number.number` and `customer.number` in webhook payloads can be `null` on web calls.
- Path parameters are percent-encoded. An empty value, `.` or `..` is rejected before a request is sent.
- GET, PUT and DELETE requests are retried on 5xx responses, timeouts and network errors. POST and PATCH requests are retried only on 429. On 429 the client waits for the `Retry-After` header, up to 30 seconds.
- When the API returns both `error` and `message`, the error message contains both.
- Debug output masks the values of keys that look like secrets.
- The error for a missing API key links to https://dashboard.voicedock.ai.
- `CallStatus` includes `ringing`, `ended-with-error`, `transferred`, `rejected` and `insufficient-credits`, and accepts other values the API returns.

### Removed

- Support for Node.js 20, which reached end of life on 30 April 2026. The package requires Node.js 22 or later.
- `byok.getConfig()`.
- The `limit` and `offset` parameters of `campaigns.listLeads()`.
- `name` on `CampaignLeadCreateParams` and `CampaignLead`, and `updated_at` on `CampaignLead`.
- `code` and `param` on `ApiRequestError`, and `type` and `param` on `ApiError`.
- `inbound_addresses`, `outbound_address` and `outbound_number` on the SIP trunk types, and `function_definition`, `server_url` and `server_secret` on the tool template types.
- `template_id` on `AnalysisPlan.structured_data_plan`.

## [1.0.1] - 2026-03-24

### Changed

- The main class is exported as `HMSSovereign`. `HmsSovereign` remains available as a deprecated alias.

## [1.0.0] - 2026-03-24

### Added

- First release, with resources for assistants, calls and call control, phone numbers, campaigns, SIP trunks, voices, usage, BYOK, tool templates, analysis templates, domains and organizations.
- Auto-pagination with `listAll()` on calls and usage.
- Automatic retries with exponential backoff on 5xx and 429 responses.
- Webhook signature verification.

[Unreleased]: https://github.com/flireo-bv-org/hmsovereign-node/compare/v2.3.0...HEAD
[2.3.0]: https://github.com/flireo-bv-org/hmsovereign-node/compare/v2.2.0...v2.3.0
[2.2.0]: https://github.com/flireo-bv-org/hmsovereign-node/compare/v2.1.0...v2.2.0
[2.1.0]: https://github.com/flireo-bv-org/hmsovereign-node/compare/v2.0.0...v2.1.0
[2.0.0]: https://github.com/flireo-bv-org/hmsovereign-node/compare/v1.0.1...v2.0.0
[1.0.1]: https://github.com/flireo-bv-org/hmsovereign-node/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/flireo-bv-org/hmsovereign-node/releases/tag/v1.0.0
