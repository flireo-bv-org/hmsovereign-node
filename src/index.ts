import { HttpClient } from "./client";
import type { ClientOptions } from "./client";
import { Assistants } from "./resources/assistants";
import { Calls } from "./resources/calls";
import { Numbers } from "./resources/numbers";
import { Campaigns } from "./resources/campaigns";
import { SipTrunks } from "./resources/sip-trunks";
import { Voices } from "./resources/voices";
import { Usage } from "./resources/usage";
import { BYOK } from "./resources/byok";
import { ToolTemplates } from "./resources/tool-templates";
import { McpServers } from "./resources/mcp-servers";
import { AnalysisTemplates } from "./resources/analysis-templates";
import { Domains } from "./resources/domains";
import { Organizations } from "./resources/organizations";
import { Workflows } from "./resources/workflows";
import { Arena } from "./resources/arena";

export class HMSSovereign {
  readonly assistants: Assistants;
  readonly calls: Calls;
  readonly numbers: Numbers;
  readonly campaigns: Campaigns;
  readonly sipTrunks: SipTrunks;
  readonly voices: Voices;
  readonly usage: Usage;
  readonly byok: BYOK;
  readonly toolTemplates: ToolTemplates;
  readonly mcpServers: McpServers;
  readonly analysisTemplates: AnalysisTemplates;
  readonly domains: Domains;
  readonly organizations: Organizations;
  readonly workflows: Workflows;
  readonly arena: Arena;

  constructor(options: ClientOptions) {
    const client = new HttpClient(options);

    this.assistants = new Assistants(client);
    this.calls = new Calls(client);
    this.numbers = new Numbers(client);
    this.campaigns = new Campaigns(client);
    this.sipTrunks = new SipTrunks(client);
    this.voices = new Voices(client);
    this.usage = new Usage(client);
    this.byok = new BYOK(client);
    this.toolTemplates = new ToolTemplates(client);
    this.mcpServers = new McpServers(client);
    this.analysisTemplates = new AnalysisTemplates(client);
    this.domains = new Domains(client);
    this.organizations = new Organizations(client);
    this.workflows = new Workflows(client);
    this.arena = new Arena(client);
  }
}

/** @deprecated Use HMSSovereign instead */
export const HmsSovereign = HMSSovereign;

// Re-export everything
export { Page, AutoPaginator } from "./pagination";
export { Webhooks, WebhookVerificationError } from "./webhooks";
export type { WebhookVerifyOptions } from "./webhooks";
export type { ClientOptions } from "./client";
export {
  HmsSovereignError,
  ApiRequestError,
  AuthenticationError,
  NotFoundError,
  RateLimitError,
  InsufficientCreditsError,
} from "./errors";

// Re-export all types
export type {
  // Common
  Pagination,
  ApiError,

  // STT
  STTProvider,
  STTConfig,

  // LLM
  LLMProvider,
  TextLLMProvider,
  RealtimeLLMProvider,
  GoogleRealtimeVoice,
  XAIRealtimeVoice,
  OpenAILiveVoice,
  ElevenLabsRealtimeVoice,
  ElevenLabsRealtimeTurnDetection,
  LLMDelegation,
  XAITurnDetection,
  LLMMessage,
  LLMConfig,
  ToolDefinition,
  McpToolDefinition,

  // TTS
  TTSProvider,
  TTSConfig,

  // Analysis and speech
  AnalysisPlan,
  SpeechConfig,
  SpeechVad,
  NoiseCancellation,
  NoiseCancellationMode,
  RecordingConsent,

  // Assistants
  Assistant,
  AssistantCreateParams,
  AssistantUpdateParams,

  // Phone Numbers
  PhoneNumber,
  PhoneNumberCreateParams,
  PhoneNumberUpdateParams,

  // WhatsApp calling
  NumberWhatsapp,
  NumberWhatsappStatus,
  NumberWhatsappErrorCode,
  NumberWhatsappUpdateParams,

  // Calls
  CallChannel,
  CallStatus,
  CallMessage,
  Call,
  CallListParams,
  TransientAssistant,
  OutboundCallParams,
  OutboundCallResponse,
  CallRecordingDeleteResponse,

  // Call Control
  ControlCommandType,
  InjectContextCommand,
  SayCommand,
  EndCallCommand,
  TransferCommand,
  CallControlCommand,
  CallControlResponse,

  // SIP Trunks
  SipTrunk,
  SipTrunkCreateParams,
  SipTrunkTransport,

  // Voices
  Voice,
  XaiRealtimeVoice,

  // Usage
  UsageLog,
  UsageSummary,
  UsageListParams,

  // BYOK
  BYOKProvider,
  BYOKKeys,
  BYOKSetParams,
  BYOKDeleteParams,
  BYOKConfig,
  BYOKConfigParams,

  // MCP Servers
  McpServer,
  McpServerCreateParams,
  McpServerTestParams,
  McpServerTestResult,
  McpServerTool,
  McpServerTransport,
  McpServerUpdateParams,
  // Tool Templates
  ToolTemplate,
  ToolTemplateType,
  ToolTemplateCreateParams,
  ToolTemplateUpdateParams,
  FunctionToolTemplateConfig,
  EndCallToolTemplateConfig,
  TransferCallToolTemplateConfig,
  TransferDestination,

  // Analysis Templates
  AnalysisTemplate,
  AnalysisTemplateCreateParams,
  AnalysisTemplateUpdateParams,

  // Campaigns
  CampaignStatus,
  CampaignUpdateStatus,
  LeadStatus,
  Campaign,
  CampaignCreateParams,
  CampaignUpdateParams,
  CampaignLead,
  CampaignLeadCreateParams,

  // Domains
  Domain,
  DomainCreateParams,
  DomainRecord,
  ResendDomain,
  ResendDomainList,
  ResendDomainSyncParams,

  // Organizations
  Organization,
  OrganizationChild,
  OrganizationGetParams,
  OrganizationCreateParams,
  OrganizationCreated,
  OrganizationRetention,
  OrganizationUpdateParams,

  // Workflows
  Workflow,
  WorkflowSummary,
  WorkflowCreateParams,
  WorkflowUpdateParams,
  WorkflowDefinition,
  WorkflowNode,
  WorkflowNodeType,
  WorkflowConversationNode,
  WorkflowToolNode,
  WorkflowTransferNode,
  WorkflowEndNode,
  WorkflowEdge,
  WorkflowNodeLLMConfig,
  WorkflowNodeToolDefinition,
  WorkflowNodeEndCallTool,
  WorkflowNodeTransferCallTool,
  WorkflowNodeWebhookTool,
  WorkflowNodeUi,

  // Arena
  ArenaSuite,
  ArenaSuiteCreateParams,
  ArenaEntity,
  ArenaTimelineEvent,
  ArenaToolMode,
  ArenaCriterionKind,
  ArenaCriterion,
  ArenaCaseSaveParams,
  ArenaCase,
  ArenaCaseListParams,
  ArenaRunStartParams,
  ArenaRunEstimate,
  ArenaVoidReason,
  ArenaVerdict,
  ArenaMetric,
  ArenaAttempt,
  ArenaAttemptRecordings,
  ArenaSchedule,
  ArenaScheduleSaveParams,
  ArenaTrend,
  ArenaTrendCell,
  ArenaTrendParams,
  ArenaRegression,
  ArenaEventData,
  ArenaEventPayload,
  ArenaEventType,
  ArenaRun,
  ArenaCatalog,

  // Webhooks
  WebhookCallInfo,
  WebhookCallArena,
  WebhookPhoneNumber,
  WebhookCustomer,
  WebhookBasePayload,
  AssistantRequestPayload,
  AssistantRequestResponse,
  AssistantConfigOverride,
  StatusUpdatePayload,
  ToolCallsPayload,
  EndOfCallReportPayload,
  WebhookPayload,
} from "./types";
