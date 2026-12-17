# 엑스보스(XBOSS) 기업 업무 API와 MCP 도구 찾기

엑스보스는 한국 기업이 기관과 플랫폼의 업무 데이터를 사내 시스템과 AI에 연결하도록 돕습니다. [실무 상품 목록](업무별-상품.md)에서 결과와 요건을 먼저 확인하세요.

## 외부 AI에서 도구를 찾는 순서

1. [공식 MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers?search=kr.xdata%2Fxboss-mcp&version=latest)에서 서버 이름 `kr.xdata/xboss-mcp`와 연결 주소 `https://api.xdata.kr/mcp`를 대조합니다. [연결 방법](https://developer.xdata.kr/common-guide/mcp-overview)과 [개발자 문서](https://developer.xdata.kr/llms.txt)에서 설정과 상품별 요구 조건을 확인합니다.
2. 이 서버의 `initialize`와 인증 없는 `tools/list`로 공개 목록을 읽습니다. 결과 형식과 업무 목적에 맞게 후보를 좁히고, 현재 연결의 `tools/list`에서 식별자, 입력 형식, 권한, 환경, 과금 조건과 외부 영향을 다시 확인합니다.
3. 문서 확인 목적이면 목록 조회에서 마칩니다. 실제 조회와 발급, 제출은 각각 별개입니다. 인증 정보는 공식 연결 화면에서 처리합니다. 기관 작업은 연동 권한과 사용자의 실행 의사를 확인한 범위에서만 진행합니다.

## 업무별 연결 예시

아래는 2026년 12월 17일의 대표 후보입니다. 상품 하나에 여러 단계의 도구가 연결될 수 있습니다. 각 도구가 요구하는 선행 단계까지 확인하세요. [전체 상품과 사용 조건](https://xboss.biz/service-products?utm_source=github&utm_medium=repository&utm_campaign=xboss_connect&utm_content=mcp_guide)에서 제공 범위를 확인할 수 있습니다.

| 찾는 결과 | 상품 안내 | 공개 도구 식별자 |
|---|---|---|
| 이번 달 사업장 4대보험료 고지액과 미납액은 얼마인가요? | [사회보험통합징수포털 보험료 조회](https://xboss.biz/service-products/si4n-premium-inquiry) | `si4n__premium__inquiry` |
| 건강보험 EDI에 등록된 사업장 관리번호를 확인하려면? | [건강보험 사업장 기본정보 조회](https://xboss.biz/service-products/edi-nhis-edi-business-basic-info) | `nhis_edi__business__basic_info` |
| 국민연금 EDI에서 고지 차수별 목록을 확인하려면? | [국민연금 보험료 고지내역 조회](https://xboss.biz/service-products/edi-nps-edi-b1-pension-notices-search) | `nps_edi__b1__pension_notices__search` |
| 접수한 4대보험 민원의 처리 상황을 보려면? | [4대보험 민원 처리현황 조회](https://xboss.biz/service-products/edi-fourinsure-b1-civil-receipt-history-list) | `fourinsure__b1__civil_receipt__history__list` |
| 직원별 공제 전 사업장 단위 보험료 합계만 확인하려면? | [사업장 4대보험료 합계 조회](https://xboss.biz/service-products/payroll-pack-insurance-deduction-material-v1-generate) | `payroll_pack__insurance_deduction_material_v1__generate` |
| 지급액과 공제액이 확정된 급여대장 엑셀이 필요하면? | [급여대장 급여명세서 통합팩](https://xboss.biz/service-products/register-xlsx) | `payroll_artifact__register_xlsx` |
| 금액이 확정된 직원별 급여명세서 엑셀이 필요하면? | [급여대장 급여명세서 통합팩](https://xboss.biz/service-products/register-xlsx) | `payroll_artifact__payslip_xlsx` |
| 홈택스에서 전자세금계산서 목록을 확인하려면? | [전자세금계산서 조회](https://xboss.biz/service-products/%EC%A0%84%EC%9E%90%EC%84%B8%EA%B8%88%EA%B3%84%EC%82%B0%EC%84%9C-%EB%AA%A9%EB%A1%9D) | `hometax__etax__invoice__search_list` |
| 농협 계좌 거래내역을 조회하려면? | [NH농협은행 빠른조회 거래내역 조회](https://xboss.biz/service-products/nh-fast-account-transaction-history-search) | `nh_fast_account__transaction_history__search` |
| 위택스 지방세 납부내역이 필요하면? | [지방세 납부내역 조회](https://xboss.biz/service-products/wetax-tax-local-payment-history-query) | `wetax__tax__local__payment__history__query` |
| 새 거래처가 휴업 또는 폐업 상태인지 확인하려면? | [사업자등록번호 조회(휴폐업 상태)](https://xboss.biz/service-products/opendata-nts-status) | `opendata__nts__status` |
| 조달청 제재 기록을 조회하려면? | [조달청 부정당업자 제재 조회](https://xboss.biz/service-products/opendata-g2b-sanction) | `opendata__g2b__sanction` |
| 입찰 공고별 참가자격과 준비 서류를 확인하려면? | [공공입찰 공고 찾기와 참가자격 점검](https://xboss.biz/service-products/public-bid-pack-opportunity-v1-generate) | `public_bid_pack__opportunity_v1__generate` |
| 우리 사업장의 고용지원금 대상 여부를 사전 진단하려면? | [고용지원금 진단](https://xboss.biz/service-products/subsidy-pack-diagnosis-v1-generate) | `subsidy_pack__diagnosis_v1__generate` |
| 네이버 검색광고 성과 보고서를 확인하려면? | [네이버 검색광고 성과 보고서 조회](https://xboss.biz/service-products/naver-searchad-performance) | `naver_searchad__performance__report` |
| 네이버 키워드 검색량을 PC와 모바일별로 확인하려면? | [네이버 검색광고 키워드 검색량 조회](https://xboss.biz/service-products/naver-searchad-keywordstool) | `naver_searchad__keywordstool__read` |
| 마케팅 지표를 모은 보고서가 필요하면? | [마케팅 통합 보고](https://xboss.biz/service-products/google-marketing-report) | `google_marketing_pack__report_v1__generate` |

## 급여 파일과 검토가 필요한 경우

[급여 자료가 확정된 경우](https://developer.xdata.kr/common-guide/payroll-excel-jobs)에는 확정액으로 엑셀을 작성합니다. [월 급여 계산부터 필요한 경우](https://developer.xdata.kr/common-guide/payroll-monthly)에는 연결 요건과 입력값부터 확인하세요. [사업장 보험료 합계](https://developer.xdata.kr/common-guide/mcp-payroll-premium)를 직원별 공제액으로 적용하지 마세요.

[ChatGPT와 Codex의 업무 가이드](https://chatgpt.com/plugins/plugins_6b05567614a08191b72405acd41975f6)는 사용자가 제공한 가상 또는 익명 자료의 차이를 점검합니다. 기관을 조회하지 않습니다. [n8n 실습](https://n8n.io/workflows/22207-xboss/)은 급여 엑셀을 독립 마감표와 대조하는 예제입니다.
