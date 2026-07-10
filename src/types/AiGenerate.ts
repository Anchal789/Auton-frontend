/**
 * Types for POST /api/Ai/generate
 * Based on backend GenerateTestCasesRequestBody
 */
export interface AiGenerateRequest {
	/** Required. The project to generate test cases for. */
	projectId: string;
	/**
	 * Accepts: Swagger/OpenAPI URL OR raw OpenAPI JSON string.
	 * e.g. "https://myapi.com/swagger/v1/swagger.json"
	 *   or '{ "openapi": "3.0.1", "paths": { ... } }'
	 */
	openApiSpec: string;
	/** Optional business context / feature description */
	businessContext?: string;
	/** Max test cases per endpoint. Default 5 (backend default) */
	maxTestCasesPerEndpoint: number;
	/** Run validation pass. Default true */
	runValidation: boolean;
}

/**
 * Backend AiPipelineResultDto — direct response from POST /api/Ai/generate
 * Note: AI controller returns this directly (not wrapped in ApiResponse<T>)
 */
export interface AiPipelineResultDto {
	projectId: string;
	testCasesGenerated: number;
	testCasesSaved: number;
	strategy: TestStrategyDto | null;
	validationReport: ValidationResultDto | null;
	warnings: string[];
	totalDurationMs: number;
	pipelineRunId: string;
	uncoveredEndpoints: string[];
	generationMode: number; // GenerationMode enum
	executableTestCases: ExecutableTestCaseDto[];
}

export interface TestStrategyDto {
	flows: string[];
	riskAreas: string[];
	edgeCases: string[];
	scenarios: ScenarioDto[];
	rawReasoning: string;
}

export interface ScenarioDto {
	endpoint: string;
	method: string;
	description: string;
	testType: string;
	priority: number; // Priority enum: 1=Critical,2=High,3=Medium
}

export interface ValidationResultDto {
	validatedTestCases: GeneratedTestCaseDto[];
	issues: ValidationIssueDto[];
	removedDuplicates: number;
	improvedAssertions: number;
	isValid: boolean;
	fixedIssues: string[];
	originalCount: number;
	finalCount: number;
}

export interface ValidationIssueDto {
	testCaseTitle: string;
	severity: string; // "Error" | "Warning" | "Info"
	message: string;
	suggestion?: string;
}

export interface GeneratedTestCaseDto {
	title: string;
	endpoint: string;
	method: string;
	requestBody?: string;
	requestHeaders: Record<string, string>;
	expectedResult: string;
	priority: number; // 1=Critical, 2=High, 3=Medium
	testType: string; // "Happy" | "Negative" | etc.
	steps: GeneratedStepDto[];
}

export interface GeneratedStepDto {
	name: string;
	method: string;
	url: string;
	requestBody?: string;
	requestHeaders: Record<string, string>;
	assertions: GeneratedAssertionDto[];
	extractions: GeneratedExtractionDto[];
}

export interface GeneratedAssertionDto {
	type: string; // "statuscode" | "bodyContains" | "fieldEquals"
	jsonPath?: string;
	expected: string;
}

export interface GeneratedExtractionDto {
	variable: string;
	jsonPath: string;
	defaultValue?: string;
}

export interface ExecutableTestCaseDto {
	id?: string;
	title: string;
	description?: string;
	endpoint: string;
	method: string;
	testType: string;
	priority: number;
	steps: GeneratedStepDto[];
}
