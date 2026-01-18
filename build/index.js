// src/index.ts
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";
// 1. 서버 인스턴스 생성
const server = new Server({
    name: "stock-agent",
    version: "1.0.0",
}, {
    capabilities: {
        tools: {},
    },
});
// 2. 도구 목록 정의 (이 서버가 할 수 있는 일)
server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
        tools: [
            {
                name: "say_hello",
                description: "사용자에게 반갑게 인사합니다.",
                inputSchema: {
                    type: "object",
                    properties: {
                        username: { type: "string", description: "사용자의 이름" },
                    },
                    required: ["username"],
                },
            },
        ],
    };
});
// 3. 도구 실행 로직 (실제 행동)
server.setRequestHandler(CallToolRequestSchema, async (request) => {
    if (request.params.name === "say_hello") {
        const name = String(request.params.arguments?.username);
        return {
            content: [{ type: "text", text: `반갑습니다, ${name}님! Cursor에서 직접 연결된 주식 에이전트입니다.` }],
        };
    }
    throw new Error("Unknown tool");
});
// 4. 서버 시작 (Stdio 모드)
const transport = new StdioServerTransport();
await server.connect(transport);
