<!-- Generated from catalog/public-products.json. -->
# 엑스보스(XBOSS) Connect | 홈택스, 4대보험, 정부24, 은행, 위택스 업무 자동화

![엑스보스 XBOSS Connect](docs/assets/banner.svg)

홈택스 전자세금계산서와 은행 입금이 맞지 않을 때 어떤 내역을 대조해야 할까요? 건강보험 EDI와 국민연금 EDI에서 사업장 고지내역을 확인하려면 어떤 연결이 필요할까요? 필요한 결과에 따라 시작하세요.

| 원하는 결과 | 시작하기 |
| --- | --- |
| 급여대장 검산, 매출과 입금 대조, 증명서 준비 | [ChatGPT와 Codex 한국어 가이드](https://chatgpt.com/plugins/plugins_6b05567614a08191b72405acd41975f6)에서 가상 자료로 질문하세요. 기관에 직접 접속하지 않습니다. |
| 마감표와 비교한 엑셀, 직원별 급여명세서 검토본 | [n8n 가상 급여 마감 예제](https://n8n.io/workflows/22207-xboss/)를 실행하세요. 내장 예제에는 XBOSS API 키가 필요 없습니다. |
| 세금계산서, 4대보험료, 은행 거래내역과 기업카드 승인내역, 거래처와 입찰 자격, 고용지원금, 광고 성과 | [업무별 상품 찾기](docs/업무별-상품.md)에서 원하는 결과와 준비 사항을 확인하세요. |
| 사내 서비스와 AI 에이전트에 업무 연결 | [한국어 질문으로 MCP 도구 찾기](docs/agent-discovery.md)에서 후보를 고르고 연결한 계정의 권한과 입력 조건을 확인하세요. |

[사용하는 앱의 연결 방법](docs/ai-connect.md) / [API 개발 시작](docs/quickstart.md) / [현재 공식 상품 목록](https://xboss.biz/service-products?utm_source=github&utm_medium=repository&utm_campaign=xboss_connect&utm_content=readme_catalog) / [English](README.en.md)

## 이런 업무부터 찾아보세요

| 필요한 업무 | 얻는 결과 |
| --- | --- |
| [전자세금계산서 발행](docs/products/%EC%A0%84%EC%9E%90%EC%84%B8%EA%B8%88%EA%B3%84%EC%82%B0%EC%84%9C-%EB%B0%9C%ED%96%89.md) | 거래 내용을 확인하고 전자세금계산서 발행 |
| [전자세금계산서 수정 취소](docs/products/%EC%A0%84%EC%9E%90%EC%84%B8%EA%B8%88%EA%B3%84%EC%82%B0%EC%84%9C-%EB%B0%9C%ED%96%89%EC%B7%A8%EC%86%8C.md) | 원본 세금계산서 전액 취소 수정발행 |
| [현금영수증 발급](docs/products/%ED%98%84%EA%B8%88%EC%98%81%EC%88%98%EC%A6%9D-%EB%B0%9C%ED%96%89.md) | 현금 결제 건의 현금영수증 발급 |
| [급여대장 급여명세서 통합팩](docs/products/register-xlsx.md) | 급여대장과 직원별 급여명세서 엑셀을 각각 생성 |
| [정부24 사업자등록증명원(법인) 발급](docs/products/gov24-business-registration-certificate-issue.md) | 정부24에서 법인 사업자등록증명 발급 |
| [원천세 정기신고 제출](docs/products/%EC%9B%90%EC%B2%9C%EC%84%B8-%EC%A0%95%EA%B8%B0%EC%8B%A0%EA%B3%A0-%EC%A0%9C%EC%B6%9C.md) | 작성, 검토를 마친 원천세 정기신고 제출 |
| [국세완납증명서 자동 신청 후 내려받기](docs/products/%EC%A6%9D%EB%AA%85%EC%84%9C-%EC%9E%90%EB%8F%99-%EC%8B%A0%EC%B2%AD-%EB%82%B4%EB%A0%A4%EB%B0%9B%EA%B8%B0.md) | 국세완납증명서 신청부터 PDF 받기까지 |
| [네이버 검색광고 성과 보고서 조회](docs/products/naver-searchad-performance.md) | 네이버 검색광고 성과 조회 |
| [마케팅 통합 보고](docs/products/google-marketing-report.md) | 측정 진단, 웹사이트 성과, 검색 실적을 보고서로 |
| [측정 연결 감사](docs/products/google-measurement-audit.md) | 광고와 웹사이트의 전환 측정 연결 점검 |
| [고용보험 산재보험 사업장 가입정보 조회](docs/products/comwel-info-workplace-insurance-enrollment-search.md) | 사업장의 고용보험과 산재보험 가입 상태 확인 |
| [법인세 분기 거래자료 통합 조회](docs/products/corporate-tax-pack-quarter-v1-generate.md) | 법인세 결산용 분기별 매출과 매입, 납부 자료 수집 |
| [전자세금계산서 조회](docs/products/%EC%A0%84%EC%9E%90%EC%84%B8%EA%B8%88%EA%B3%84%EC%82%B0%EC%84%9C-%EB%AA%A9%EB%A1%9D.md) | 홈택스 매출과 은행 입금을 대조할 엑셀 자료 준비 |

[업무별 상품 찾기](docs/업무별-상품.md)에서 원하는 결과를 고르세요. [이전 버전 사용자 안내](docs/migration.md)에는 상품 통합과 4대보험 신고 전 주의사항이 있습니다.
상품별 입력과 기관 연결 요건을 확인하세요. 신고 초안은 최종 제출과 구분하고, 실제 발행, 제출은 내용을 확인한 뒤 진행하세요.

## 가장 편한 방법으로 시작하세요

- **브라우저에서:** 아래에서 상품을 고르고 상품별 시작 링크를 여세요.
- **AI에서:** [연결 안내](docs/ai-connect.md)에 따라 공식 MCP를 연결하세요. 현재 도구 목록으로 지원 업무와 입력을 확인할 수 있습니다.
- **코드에서:** 이 저장소의 ZIP을 내려받아 압축을 풀고, 해당 폴더에서 아래 명령을 실행하세요. Node.js 22 이상이 필요합니다.

```sh
node bin/xboss.mjs search "세금계산서"
node bin/xboss.mjs search "4대보험"
node bin/xboss.mjs search "마케팅"
node bin/xboss.mjs doctor --anonymous
node bin/xboss.mjs schema register-xlsx --anonymous
node bin/xboss.mjs schema register-xlsx --anonymous --template
```

검색과 공개 연결 확인은 계정 없이 사용할 수 있습니다. 묶음 상품은 개별 업무를 먼저 선택하세요.
선택한 상품의 입력은 `schema`로 확인하세요. `--template`의 `null`은 실행 전에 실제 값으로 채웁니다.
실제 업무는 [시작 안내](docs/quickstart.md)에 따라 연결 정보를 설정한 뒤 실행하세요.

## 연결 방식

| 사용 목적 | 제공 방식 |
| --- | --- |
| AI에게 업무 요청 | 공식 MCP 연결 안내, 현재 도구 목록과 입력 스키마 조회 |
| 프로그램에서 업무 실행 | REST 작업 제출, 상태 조회, 결과 조회 |
| 상품 찾기 | 전체 상품 문서, 로컬 검색 CLI, [공개 JSON 목록](catalog/public-products.json) |

기관 연결과 업무 처리는 XBOSS 서비스에서 수행합니다.
이 저장소는 공개 API 호출 코드와 사용 안내를 제공합니다.

## 전체 상품

2026-12-28 기준 업무 상품 **199개**. [상품별 대표 도구](docs/product-tools.ko.json)에서 도구를 찾고 실행 전에 현재 연결의 입력 조건과 권한을 확인하세요.
상품명은 모두 아래에 텍스트로 수록했습니다. 브라우저 찾기와 저장소 검색으로도 찾을 수 있습니다.

### 4대보험

- [4대보험 가입내역 확인서 발급](docs/products/edi-fourinsure-b1-certificate-apply-submit.md) — 사업장 가입내역 확인서와 가입자 명부 중 신청할 증명서를 기관에 제출하고 접수번호를 받습니다.
- [4대보험 민원 처리현황 조회](docs/products/edi-fourinsure-b1-civil-receipt-history-list.md) — 조건 없이 요청하면 기관 화면에 미리 채워진 기간의 첫 쪽에 보이는 민원마다 민원 종류, 신고일, 진행상태, 보험과 기관, 처리 지사를 돌려줍니다.
- [4대보험 증명서 발급사실 확인](docs/products/edi-fourinsure-b1-certificate-issue-fact-confirm.md) — 발급번호로 증명서가 발급된 사실이 있는지와 발급일자, 발급처, 기관 안내 문구를 돌려줍니다.

### 고용24

- [고용24 고용지원금 사전진단 조회](docs/products/work24-subsidy-diagnosis-search.md) — 고용촉진, 대체인력 지원금 등 사업주 사전진단이 있는 기업지원금 사업을 사업장 기준으로 한 번에 조회해, 사업별 진단 판정을 모아 보여 줍니다.
- [고용24 고용지원금 신청](docs/products/work24-subsidy-application-submit.md) — 고용지원금 제출 전 확인에서 제출할 수 있다고 나온 고용촉진 같은 지원사업 신청서를 고용노동부에 제출합니다.
- [고용24 고용지원금 신청 이력 조회](docs/products/work24-subsidy-application-history.md) — 고용촉진, 청년추가고용장려금 등 선택한 지원사업의 신청 건을 처리 상태와 함께 확인합니다.
- [고용24 고용지원금 지급내역 조회](docs/products/work24-subsidy-payment-history-list.md) — 사업장이 받은 고용안정 지원금은 조회 기간으로, 모성보호 급여는 지급연도로 지급내역을 조회합니다.
- [고용24 고용지원금 직원별 지급내역 조회](docs/products/work24-subsidy-payment-history-employee-list.md) — 조회 기간에 지급된 기업지원금을 직원별로 조회합니다.

### 공공데이터 기업 위험 조회

- [고용보험 산재보험 가입 사업장 조회](docs/products/opendata-comwel-workplace.md) — 사업자등록번호만 있으면 그 사업자가 고용보험과 산재보험에 가입한 사업장과 성립일자, 상시인원, 업종을 확인합니다.
- [국민연금 가입 사업장 조회](docs/products/opendata-nps-workplace.md) — 사업자등록번호와 상호로 국민연금에 가입된 사업장의 가입자 수와 당월 고지금액, 등록일, 업종을 확인합니다.
- [국세청 사업자등록 진위 확인](docs/products/opendata-nts-validate.md) — 거래처가 적어 준 사업자등록번호와 개업일자, 대표자명이 국세청 자료와 실제로 맞는지 대조합니다.
- [국토교통부 건설업 행정처분 조회](docs/products/opendata-kiscon-sanction.md) — 건설업체 공시 자료를 기간을 정해 훑고 사업자등록번호가 일치하는 건만 돌려줍니다.
- [기업 재무제표 요약 조회](docs/products/opendata-fsc-financials.md) — 법인등록번호나 사업자등록번호로 공시된 법인의 매출액과 영업이익, 당기순이익, 총자산, 총부채, 부채비율을 사업연도별로 확인합니다.
- [기업정보 조회](docs/products/opendata-fsc-corp-outline.md) — 상호나 법인등록번호, 사업자등록번호 하나로 법인의 설립일자와 산업분류, 소재지, 종업원 수, 상장 시장을 확인합니다.
- [사업자등록번호 조회(휴폐업 상태)](docs/products/opendata-nts-status.md) — 거래처 사업자등록번호로 휴업과 폐업 여부, 과세유형을 국세청 자료로 확인합니다.
- [사업장 건물 실거래가 조회](docs/products/opendata-nrg-trades.md) — 사업장 주소나 사업자등록번호로 그 지번의 상업용과 업무용 부동산 매매 실거래를 최근 기간만큼 확인합니다.
- [사업장 건축물대장 조회](docs/products/opendata-bld-register.md) — 사업장 주소나 사업자등록번호로 그 지번의 건축물대장 표제부를 확인합니다.
- [사업장폐기물 행정처분 조회](docs/products/opendata-env-waste-sanction.md) — 폐기물을 다루는 거래처가 행정처분을 받은 적이 있는지 사업자등록번호로 확인합니다.
- [상업용 건물 기준시가 조회](docs/products/opendata-nts-commercial-building-standard-value.md) — 상업용 건물과 오피스텔의 주소나 법정동 코드와 지번으로 호실마다 고시된 기준시가를 확인합니다.
- [상호로 사업자번호 조회](docs/products/opendata-comwel-name-search.md) — 상호만 알아도 그 이름의 사업자를 찾아 사업자등록번호와 사업장명, 주소, 성립일을 확인합니다.
- [조달청 부정당업자 제재 조회](docs/products/opendata-g2b-sanction.md) — 공공 입찰과 계약에서 문제가 됐던 업체인지 사업자등록번호 하나로 확인합니다.
- [통신판매 사업자 조회](docs/products/opendata-ftc-mail-order.md) — 상호나 사업자등록번호로 통신판매를 신고한 사업자를 찾아 운영 상태와 신고일자, 소재지를 확인합니다.

### 공공입찰 참가자격

- [공공입찰 공고 찾기와 참가자격 점검](docs/products/public-bid-pack-opportunity-v1-generate.md) — 조달 유형과 기간으로 공공 입찰 공고를 찾고, 공고마다 참여 가능, 서류 준비 필요, 불가로 참가자격을 점검합니다.
- [입찰 진행 추적](docs/products/public-bid-pack-progress-v1-generate.md) — 입찰공고번호, 사전규격 등록번호, 발주계획 번호, 조달요청 번호 가운데 하나로 발주계획부터 계약까지 진행 단계를 한 번에 추적하고, 현재 단계와 다음 할 일을 정리합니다.

### 교통민원24

- [교통민원24 기납과태료 조회](docs/products/efine-paid-penalty-query.md) — 이미 납부한 과태료를 전체 기간이나 석 달 이내 구간으로 조회합니다.
- [교통민원24 기납범칙금 조회](docs/products/efine-paid-violation-query.md) — 이미 납부한 범칙금을 페이지 단위로 조회합니다.
- [교통민원24 미납 과태료 조회](docs/products/efine-unpaid-penalty-query.md) — 남아 있는 과태료를 전체기간이나 기간을 정해 조회합니다.
- [교통민원24 미납범칙금 조회](docs/products/efine-unpaid-violation-query.md) — 남아 있는 범칙금을 페이지 단위로 조회합니다.
- [교통민원24 최근단속내역 조회](docs/products/efine-recent-enforcement-query.md) — 보유 차량에 최근 단속이 걸렸는지 차량번호로 조회합니다.

### 국민건강보험공단 EDI

- [건강보험 납부확인서와 4대보험 완납증명서 발급](docs/products/edi-nhis-edi-certificates-payment-completion-issue.md) — 증명서 종류와 연도, 용도, 발급구분을 입력하면 사업장 건강보험 납부확인서나 4대보험 완납증명서를 발급해 PDF 파일로 받습니다.
- [건강보험 사업장 기본정보 조회](docs/products/edi-nhis-edi-business-basic-info.md) — 연동 계정으로 요청하면 로그인한 건강보험 EDI 세션이 가진 사업장 기본정보를 받습니다.
- [건강보험 서류 진위 확인](docs/products/edi-nhis-edi-public-document-authenticity-verify.md) — 서류 종류와 발급번호를 입력하면 보험료 납부확인서는 기관의 진위 확인 결과를, 자격득실 확인서는 기관이 찾은 건수를 받습니다.
- [건강보험료 납부와 미납 내역 조회](docs/products/edi-nhis-edi-hr-payroll-payment-status-list.md) — 연동 계정으로 요청하면 기본으로 올해 건강보험의 달마다 고지금액, 납부마감일, 납부일, 낸 보험료와 연체금, 미납 금액을 장기요양보험 몫과 함께 받습니다.
- [건강보험료 연말정산 산출내역서 조회](docs/products/edi-nhis-edi-hr-payroll-year-end-settlement-detail.md) — 수신문서 목록에서 직장가입자 보험료 연말정산 산출내역서 행을 찾아 열면 가입자별 행과 열을 받습니다.
- [문서함 보낸문서 목록 조회](docs/products/edi-nhis-edi-document-box-sent-documents-list.md) — 조회 기간을 입력해 요청하면 보낸 신고서마다 이름과 제출 일시, 접수 건수, 보험별 정상, 반송, 반려 건수를 받습니다.
- [보수월액 변경신청서 상세 조회](docs/products/edi-nhis-edi-document-box-sent-documents-detail.md) — 보낸문서 목록의 행 번호나 행 키로 선택한 4대보험 기준소득월액, 보수월액, 월평균보수 변경신청서 한 건의 대상자와 보험별 신고 내용을 받습니다.
- [보수월액 수신문서 조회](docs/products/edi-nhis-edi-hr-payroll-received-documents-options.md) — 기간이나 고지 연월을 입력하면 수신문서 목록의 행마다 행 번호, 문서 이름, 고지 연월과 차수, 작성 차수를 받습니다.
- [보수총액 통보서 상세 조회](docs/products/edi-nhis-edi-hr-payroll-salary-total-notice-detail.md) — 받은 문서에서 보수총액 통보서를 선택해 상세 행과 문서명, 작성 차수와 고지 차수를 돌려줍니다.
- [보험료 고지내역서 조회](docs/products/edi-nhis-edi-hr-payroll-premium-notices-search.md) — 문서를 받은 기간이나 고지 연월을 입력하면 건강과 연금, 고용, 산재 보험료의 고지내역서 목록을 받습니다.
- [사업장 건강검진 대상자 명단 조회](docs/products/edi-nhis-edi-health-checkups-targets-people.md) — 건강검진 대상자로 통보된 직원을 한 사람씩 보여 줍니다.
- [사업장 건강검진 대상자 조회](docs/products/edi-nhis-edi-health-checkups-targets-detail.md) — 최근 석 달 안에 받은 건강검진 대상자 문서에서 검진년도와 통보일, 사무직과 비사무직 대상자 수, 사업장 주소와 연락처를 돌려줍니다.
- [사업장 건강보험료 고지내역 조회](docs/products/edi-nhis-edi-hr-payroll-health-premiums-summary.md) — 고지 연월과 차수를 입력하면 사업장고지내역서(건강)를 열어 고지 인원과 건강보험, 장기요양보험의 산출, 조정, 고지 총액, 납부 마감일, 미납 금액을 받습니다.
- [사업장 보험료 전자고지서 상세 조회](docs/products/edi-nhis-edi-hr-payroll-edi-electronic-notices-detail.md) — 검색해 선택한 전자고지 한 건의 고지서 상세 행과 총 납부보험료, 총 체납액, 납부마감일 요약을 받습니다.
- [인사급여 처리결과 목록 조회](docs/products/edi-nhis-edi-hr-payroll-processing-results-list.md) — 기간이나 고지 연월을 입력하면 받은 문서와 보낸 문서의 행을 한 목록으로 받습니다.

### 국민연금공단 EDI

- [국민연금 가입자 명부 조회](docs/products/edi-nps-edi-b1-lookups-workplace-subscribers-status.md) — 지정한 사업장의 국민연금 가입자마다 성명, 자격 상태, 기준소득월액, 최초 취득일, 최종 상실일을 사업장 정보와 함께 돌려줍니다.
- [국민연금 가입증명서 발급](docs/products/edi-nps-edi-b1-certificates-membership-issue.md) — 선택한 가입자의 국민연금 가입증명서를 한글로 발급합니다.
- [국민연금 보험료 고지내역 조회](docs/products/edi-nps-edi-b1-pension-notices-search.md) — 기간이나 고지 연월을 입력하면 사업장에 온 국민연금 보험료 고지를 연월, 차수, 접수일, 열람 상태와 함께 목록으로 돌려줍니다.
- [국민연금 보험료 과오납금 조회](docs/products/edi-nps-edi-b1-lookups-workplace-premium-notices-search.md) — 지정한 사업장의 국민연금 보험료 과오납금 내역 목록과 납부금액 합계, 건수, 기관 안내 메시지를 조회합니다.
- [국민연금 보험료 지원 내역 조회](docs/products/edi-nps-edi-b1-lookups-workplace-premium-support-details.md) — 지정한 사업장의 국민연금 보험료 지원 내역을 가입자별 목록과 월별 결정 목록으로 나눠 돌려주고, 금액 합계도 목록마다 따로 냅니다.
- [국민연금 사업장 기본정보 조회](docs/products/edi-nps-edi-b1-workplace-main-basic-info.md) — 지정한 사업장의 기본정보와 가입자 수, 관할 지사, 기준소득월액 상하한 정보, 메인 화면의 공지와 배너가 있으면 함께 돌려줍니다.
- [국민연금 신고 처리결과 목록 조회](docs/products/edi-nps-edi-b1-declarations-processing-results-search.md) — 조회 기간과 신고 서식을 입력하면 국민연금 EDI로 낸 신고마다 신고일자, 접수번호, 처리 상태, 보험별 확인 상태를 돌려줍니다.
- [국민연금 증명서 신청 처리결과 조회](docs/products/edi-nps-edi-b1-certificates-application-results-search.md) — 접수 기간과 증명서 종류, 처리 상태를 입력하면 국민연금 증명서 신청 건마다 접수번호, 문서번호, 처리 상태를 돌려줍니다.
- [국민연금 지원금 환수 결정 조회](docs/products/edi-nps-edi-b1-lookups-pension-support-recovery-decisions-search.md) — 환수 결정 연월을 정해 국민연금 지원금의 환수 결정 금액과 대상자별 내역을 조회합니다.
- [국민연금 통지문서 조회](docs/products/edi-nps-edi-b1-pension-notification-documents-search.md) — 기간과 통지 서식을 입력하면 사업장에 온 연금 통지문서를 서식명, 송수신 구분, 열람 상태, 통지일시와 함께 목록으로 돌려줍니다.

### 근로복지공단

- [4대보험 상실신고](docs/products/comwel-qualification-loss-execute.md) — 여러 명단 파일이나 직접 입력한 대상자를 한 번에 상실 신고합니다.
- [4대보험 취득신고](docs/products/comwel-qualification-acquisition-execute.md) — 여러 명단 파일이나 직접 입력한 대상자를 한 번에 취득 신고합니다.
- [고용보험 산재보험 사업장 가입정보 조회](docs/products/comwel-info-workplace-insurance-enrollment-search.md) — 사업장이 고용보험과 산재보험에 가입되어 있는지, 현재 상태와 성립일, 소멸일, 업종이 무엇인지 한 번에 조회합니다.
- [고용보험 산재보험 요율 조회](docs/products/comwel-info-workplace-rate-search.md) — 보험연도를 입력하면 사업장에 적용되는 일반요율, 개별요율, 적용요율과 실업급여요율, 고용안정 직업능력개발요율을 한 번에 조회합니다.
- [고용보험 산재보험 취득 상실신고 이력 조회](docs/products/comwel-info-qualification-report-history-search.md) — 접수 기간을 입력하면 사업장이 낸 근로자 취득 신고와 상실 신고의 접수번호, 접수일자, 처리상태, 처리일자를 조회합니다.
- [고용보험 산재보험 취득자명부 조회](docs/products/comwel-info-acquired-worker-ledger-search.md) — 조회 기간을 입력하면 고용보험이나 산재보험 취득자명부에서 근로자명, 취득일, 상실일, 전근일, 월평균보수를 받습니다.
- [고용보험 산재보험료 부과고지 조회](docs/products/comwel-info-premium-billing-notice-search.md) — 부과 연도와 월만 정하면 그 달 사업장에 고지된 산재보험료와 고용보험료를 월별 합계로 받아옵니다.
- [근로자 고용보험 산재보험 이력 조회](docs/products/comwel-info-employment-status-search.md) — 사업장 근로자마다 산재보험과 고용보험의 취득일, 상실일, 상태, 월평균보수를 한 표로 조회합니다.
- [근로자 고용보험 산재보험료 조회](docs/products/comwel-info-individual-billed-premium-detail.md) — 선택한 근로자 한 사람의 부과고지보험료를 산재보험과 고용보험으로 나눠, 근로자 부담분과 사업장 부담분을 월별로 받아옵니다.
- [두루누리 지원금 및 환수 내역 조회](docs/products/comwel-info-durunuri-support-search.md) — 조회월을 입력하면 사업장 근로자의 두루누리 사회보험료 지원금과 환수금, 합계를 함께 조회합니다.
- [보수총액 신고내역 조회](docs/products/comwel-info-gross-wage-report-search.md) — 보험연도를 입력하면 사업장이 낸 보수총액 신고의 회차와 근로자별 연간보수총액, 월평균보수, 고용일을 함께 조회합니다.

### 급여 묶음

- [사업장 4대보험료 합계 조회](docs/products/payroll-pack-insurance-deduction-material-v1-generate.md) — 건강보험료, 장기요양보험료, 국민연금보험료, 고용보험료(실업급여분)를 기관마다 찾지 않고 한 번에 받고 합계도 계산합니다.

### 급여 문서

- [급여대장 급여명세서 통합팩](docs/products/register-xlsx.md) — 직원별 급여 자료를 한 번 정리하면 급여대장과 급여명세서를 표준 서식 엑셀로 함께 만들고, 급여대장의 합계 행은 자동으로 계산해 채워 드립니다.

### 기업정보 브리프

- [기업 종합 프로필](docs/products/company-info-pack-profile-v1-generate.md) — 거래처나 투자 대상 회사의 사업자 상태와 공공 제재, 보험 가입 사업장, 재무 요약, 사업장 건물까지 한 번의 요청으로 한 장에 받습니다.
- [기업정보 리스크 브리프](docs/products/company-info-pack-brief-v1-generate.md) — 새 거래처의 사업자등록 상태, 부정당업자, 건설과 폐기물 행정처분 조회 결과를 한 번의 요청으로 한 장에 받습니다.

### 네이버 검색광고

- [네이버 검색광고 노출 문제 점검](docs/products/naver-searchad-measurement-audit.md) — 입력할 값 없이 계정의 캠페인, 광고그룹, 광고, 키워드와 비즈머니 잔액을 모두 읽고 광고가 나가지 않게 막는 다섯 가지 문제를 찾아 수정할 방법과 함께 알려 줍니다.
- [네이버 검색광고 비즈머니 잔액 조회](docs/products/naver-searchad-bizmoney.md) — 네이버 검색광고 광고비로 사용하는 비즈머니 잔액을 입력할 값 없이 확인합니다.
- [네이버 검색광고 성과 보고서 조회](docs/products/naver-searchad-performance.md) — 캠페인이나 광고그룹의 노출, 클릭, 비용 같은 성과를 받아 옵니다.
- [네이버 검색광고 캠페인 만들기](docs/products/naver-searchad-campaigns-create.md) — 캠페인 이름과 유형을 입력하면 캠페인이 만들어지고, 받은 캠페인 식별자로 광고그룹 만들기를 이어갑니다.
- [네이버 검색광고 캠페인 목록 조회](docs/products/naver-searchad-campaigns.md) — 연동한 네이버 검색광고 계정의 캠페인 목록을 입력할 값 없이 한 번에 받아 옵니다.
- [네이버 검색광고 키워드 검색량 조회](docs/products/naver-searchad-keywordstool.md) — 키워드를 다섯 개까지 입력하면 연관 키워드마다 PC 월간 검색수와 모바일 월간 검색수를 나눠 받아 옵니다.

### 네이버 마케팅

- [네이버 블로그 글쓰기 임시저장](docs/products/naver-blog-post-draft-save.md) — 준비한 제목과 본문, 태그, 카테고리를 내 네이버 블로그에 임시저장합니다.
- [네이버 블로그 내 글 조회](docs/products/naver-blog-owner-post.md) — 연결한 내 네이버 블로그의 글을 글 번호로 조회하면 제목과 작성일, 본문까지 받아 옵니다.
- [네이버 블로그 방문 통계 조회](docs/products/naver-blog-owner-stats.md) — 연결한 내 네이버 블로그의 방문 통계를 입력한 지표와 기준일로 받아 옵니다.

### 네이버 블로그 검색

- [네이버 블로그 검색 조회](docs/products/naver-blog-search.md) — 검색어에 맞는 네이버 블로그 글을 목록으로 받아 옵니다.

### 노무 계산

- [연차와 연차수당 계산](docs/products/labor-calc-annual-leave-calculate.md) — 입사일과 기준일을 입력하면 1년 미만 월 단위 연차와 해마다 발생하는 연차, 기준일에 사용할 수 있는 일수와 다음 발생일을 계산합니다.
- [월급 실수령액 계산](docs/products/labor-calc-net-pay-calculate.md) — 계산 월과 월급을 입력하면 근로자가 부담하는 4대보험료와 근로소득 간이세액, 지방소득세를 공제해 실수령액을 계산합니다.
- [주휴수당 계산](docs/products/labor-calc-weekly-holiday-pay-calculate.md) — 시급과 1주 소정근로시간을 입력하면 주휴수당과 한 주 총급여, 월 환산 주휴수당을 계산합니다.
- [통합고용 고용증대 세액공제 계산](docs/products/labor-calc-employment-tax-credit-calculate.md) — 연도별 상시근로자 수와 청년 인원을 입력하면 2021년부터 2025년까지 받을 수 있었던 고용 관련 세액공제 예상액과 경정청구 마감일을 계산합니다.
- [퇴직금 계산](docs/products/labor-calc-severance-calculate.md) — 입사일, 마지막 근무일, 퇴직 전 3개월 임금을 입력하면 법정 퇴직금과 퇴직소득세, 지방소득세, 세후 수령액을 한 번에 계산합니다.

### 마케팅 통합 보고

- [마케팅 통합 보고](docs/products/google-marketing-report.md) — 애널리틱스 측정 진단과 웹사이트 성과, Search Console 검색 실적을 한 번의 요청으로 조회해 보고서 하나로 묶어 줍니다.
- [측정 연결 감사](docs/products/google-measurement-audit.md) — 계정 연결과 태그, 전환 설정, 사이트 색인을 한 번의 요청으로 점검합니다.

### 법인세 자료 조회

- [법인세 분기 거래자료 통합 조회](docs/products/corporate-tax-pack-quarter-v1-generate.md) — 법인세 신고와 결산에 필요한 한 분기의 매출, 매입, 국세 납부 자료 열 가지를 한 번의 요청으로 모으고 조회마다 엑셀 파일과 수집 상태로 정리합니다.

### 부가세 신고

- [부가세 공제판정과 세무사 검토](docs/products/vat-deduction-review.md) — 모은 자료로 매입세액 공제 여부를 자동으로 판정해 세무사 검토용으로 정리합니다.
- [부가세 신고 자료 준비](docs/products/vat-source-preparation.md) — 흩어진 매출과 매입 자료를 한 번에 끌어와 부가세 신고 준비 상태로 모읍니다.
- [부가세 카드 매입 공제 변경 반영](docs/products/vat-card-change-apply.md) — 공제와 불공제로 변경할 사업용 카드 매입 건을 한 번에 기관 목록에 반영합니다.

### 블로그 자동작성

- [AI 블로그 글 자동작성](docs/products/blog-autowrite-generate.md) — 주제와 설정을 입력하면 엑스보스 스타일로 블로그 본문 초안을 만들어 돌려줍니다.

### 사회보험통합징수포털

- [사회보험통합징수포털 납부확인서 발급](docs/products/si4n-payment-confirmation-issue.md) — 건강보험과 국민연금, 고용보험, 산재보험의 납부확인서를 발급하고, 합산고지를 신청한 사업장은 네 보험 합산 확인서도 받습니다.
- [사회보험통합징수포털 보험료 조회](docs/products/si4n-premium-inquiry.md) — 4대보험 보험료가 얼마이고 미납이 남아 있는지 고지년월과 함께 호출 한 번으로 받습니다.

### 신한은행 간편조회

- [신한은행 간편조회 거래내역 조회](docs/products/shinhan-easy-accounts-transaction-history-search.md) — 기간을 지정해 신한은행 계좌의 거래내역을 건별로 받습니다.

### 신한카드 기업카드

- [신한카드 기업카드 이용내역 조회](docs/products/%EC%8B%A0%ED%95%9C%EC%B9%B4%EB%93%9C-%EA%B8%B0%EC%97%85%EC%B9%B4%EB%93%9C-%EC%9D%B4%EC%9A%A9%EB%82%B4%EC%97%AD-%EC%A1%B0%ED%9A%8C.md) — 연결한 법인의 기업카드 승인내역을 마지막 페이지까지 모아 한 번에 받습니다.

### 우리은행 빠른조회

- [우리은행 빠른조회 거래내역 조회](docs/products/woori-bank-accounts-transaction-history-search.md) — 시작일과 종료일을 정해 우리은행 계좌의 거래내역을 받습니다.

### 위택스

- [법인지방소득세 신고내역 상세 조회](docs/products/wetax-tax-local-income-corporate-detail-get.md) — 법인지방소득세 신고내역 조회에서 받은 신고 참조로 신고 한 건의 안분 기준과 세액을 조회합니다.
- [법인지방소득세 신고내역 조회](docs/products/wetax-tax-local-income-corporate-history-list.md) — 연결된 법인이 신고한 법인지방소득세 신고내역을 신고일 기간으로 조회합니다.
- [법인지방소득세 신고서 원문 PDF 조회](docs/products/wetax-tax-local-income-corporate-document-download.md) — 법인지방소득세 신고내역 조회에서 받은 신고 참조로 그 신고의 신고서 원문을 PDF 파일로 받습니다.
- [전자납부번호로 지방세 세외수입 납부대상 조회](docs/products/wetax-tax-payment-lookup-query.md) — 고지서의 전자납부번호 하나로 지방세나 지방세외수입 납부대상 한 건의 금액과 납부 상태를 조회합니다.
- [지방세 고지와 미납 내역 조회](docs/products/wetax-tax-local-due-query.md) — 사업장 인증서 연동으로 조회 기간과 세목을 지정해 지방세 고지 및 미납 내역을 페이지 단위로 확인합니다.
- [지방세 납부내역 조회](docs/products/wetax-tax-local-payment-history-query.md) — 납부일 기간과 세목을 지정해 지방세 납부 이력, 전자납부번호와 기관 식별자를 페이지별로 확인합니다.
- [지방세 납부확인서 발급](docs/products/wetax-tax-local-payment-confirmation-issue.md) — 납부내역에서 확인한 전자납부번호와 납부일로 기관 납부확인서 발급을 요청하고, 결과 확인에 필요한 문서 식별자와 기관 발급일을 받습니다.
- [지방세 환급금 조회](docs/products/wetax-tax-local-refund-query.md) — 환급 가능 건수를 확인하고, 환급 기간과 유형 및 처리 상태를 지정해 신청 및 지급 이력을 확인합니다.
- [지방세외수입 부과내역 조회](docs/products/wetax-tax-non-tax-assessment-query.md) — 조회 기간을 과세연월로 입력하면 지방세외수입 부과내역을 한 쪽에 10건씩 조회합니다.
- [지방소득세 특별징수 신고](docs/products/wetax-tax-local-income-special-withholding-submit.md) — 저장 네 단계를 마친 신고를 기관에 제출합니다.
- [지방소득세 특별징수 신고 이력 조회](docs/products/wetax-tax-local-income-special-withholding-search-history.md) — 기간을 정해 그동안의 특별징수 신고 이력을 받습니다.

### 정부24

- [건강보험료 납부확인서 신청내역 조회](docs/products/gov24-health-insurance-payment-confirmation-history-query.md) — 조회 기간 31일 안에 신청한 건강보험료 납부확인서의 신청번호와 신청일시, 처리 상태를 조회합니다.
- [정부24 사업자등록증명원(법인) 발급](docs/products/gov24-business-registration-certificate-issue.md) — 거래처가 요구하는 법인 사업자등록증명을 기관 화면을 열지 않고 신청해 PDF 로 내려받습니다.
- [정부24 지방세 납세증명서(법인) 발급](docs/products/gov24-local-tax-certificate-issue.md) — 입찰과 계약에 내야 하는 법인 지방세 납세증명서를 기관 화면을 열지 않고 신청해 PDF 로 내려받습니다.

### 중소기업현황정보시스템

- [중소기업확인서 발급내역 조회](docs/products/sminfo-certificate-history-search.md) — 연결한 회사가 발급받은 중소기업확인서의 발급일, 확인서 번호, 유효기간, 기업 규모를 조회합니다.

### 지원금 진단

- [고용지원금 진단](docs/products/subsidy-pack-diagnosis-v1-generate.md) — 고용촉진, 대체인력 지원금 등 고용 지원금 17개 사업의 사전진단을 한 번에 완료하고 신청 가능, 결격 사유, 판정 전으로 나눠 드립니다.

### 통합 묶음

- [4대보험료 조회 입퇴사 신고서 작성팩](docs/products/mcp-bundle-social-insurance-v1.md) — 건강보험, 국민연금, 고용산재 보험료 고지와 납부 내역을 한 묶음에서 받아 급여 공제 금액을 맞춥니다.
- [국세 지방세 체납 환급금 조회팩](docs/products/mcp-bundle-tax-status-v1.md) — 국세와 지방세에서 현재 낼 세금과 체납, 지난 납부 내역, 아직 받지 않은 환급금을 한 묶음에서 조회합니다.
- [급여명세서 작성 원천세 신고팩](docs/products/mcp-bundle-payroll-withholding-v1.md) — 직원별 급여 자료를 입력하면 급여대장과 급여명세서를 표준 서식 엑셀로 함께 만듭니다.
- [부가세 신고 준비팩](docs/products/mcp-bundle-vat-filing-prep-v1.md) — 지난 부가세 신고내역과 신고서 원문 PDF, 신용카드 매출자료를 한 묶음에서 받아 이번 신고를 준비합니다.
- [세금계산서 현금영수증 발행팩](docs/products/mcp-bundle-tax-invoice-cash-receipt-v1.md) — 전자세금계산서와 현금영수증을 발행하고, 발행 내역과 매출 매입 합계를 확인합니다.
- [은행 계좌 거래내역 통합조회팩](docs/products/mcp-bundle-finance-card-v1.md) — 은행마다 따로 들어가던 계좌 조회를 한 묶음이 대신합니다.
- [정부지원금 진단 신청팩](docs/products/mcp-bundle-subsidy-v1.md) — 받을 수 있는 고용지원금과 결격 사유, 신청기간이 남은 공고를 한 번에 진단합니다.
- [통합 증명서 발급팩](docs/products/mcp-bundle-certificates-v1.md) — 거래처와 금융기관에 내는 증명서를 기관마다 따로 떼지 않고 한 묶음에서 신청해 PDF로 받습니다.
- [Google 네이버 광고 자동화팩](docs/products/mcp-bundle-ad-automation-v1.md) — Google 광고와 네이버 검색광고의 캠페인과 키워드를 한 묶음에서 만들고 수정합니다.

### 티스토리

- [티스토리 글쓰기 임시저장](docs/products/tistory-post-draft-save.md) — 고객이 만든 글을 태그, 카테고리와 함께 티스토리에 임시저장합니다.

### 하나은행 빠른조회

- [하나은행 빠른조회 거래내역 조회](docs/products/hana-fast-account-accounts-transaction-history-search.md) — 시작일과 종료일을 정해 하나은행 계좌의 거래내역을 받습니다.

### 홈택스

- [간이지급명세서 등 제출내역 조회](docs/products/%EC%A7%80%EA%B8%89%EB%AA%85%EC%84%B8%EC%84%9C-%EB%93%B1-%EC%A0%9C%EC%B6%9C%EB%82%B4%EC%97%AD.md) — 일용근로소득 지급명세서와 간이지급명세서를 제출 연월로 조회해 무엇을 언제 냈는지 확인합니다.
- [국세 고지 납부 내역 조회](docs/products/%EC%84%B8%EA%B8%88-%EB%82%A9%EB%B6%80-%ED%99%98%EA%B8%89-%EA%B3%A0%EC%A7%80-%EC%B2%B4%EB%82%A9-%EB%82%B4%EC%97%AD.md) — 국세청이 보낸 고지서를 발송일 기준으로 최근 십 년 범위에서 되짚어 봅니다.
- [국세 납부내역 조회](docs/products/%EA%B5%AD%EC%84%B8-%EB%82%A9%EB%B6%80%EB%82%B4%EC%97%AD-%EC%A1%B0%ED%9A%8C.md) — 정한 기간에 납부한 국세를 납부일, 세목, 귀속연도, 납부금액, 전자납부번호와 함께 건마다 조회합니다.
- [국세 납부할 세액 조회](docs/products/%EB%82%A9%EB%B6%80%ED%95%A0%EC%84%B8%EC%95%A1-%EC%A1%B0%ED%9A%8C%EB%82%A9%EB%B6%80.md) — 전자신고를 마쳤거나 고지서를 받은 뒤 현재 실제로 내야 할 세액을 세목별로 확인합니다.
- [국세 민원증명 진위 확인](docs/products/%EA%B5%AD%EC%84%B8-%EB%AF%BC%EC%9B%90%EC%A6%9D%EB%AA%85-%EC%A7%84%EC%9C%84-%ED%99%95%EC%9D%B8.md) — 거래처에게 받은 국세 민원증명이 실제로 발급된 문서인지 발급번호와 납세자 등록번호로 확인합니다.
- [국세 서비스 회원 등록여부 조회](docs/products/%EA%B5%AD%EC%84%B8-%EC%84%9C%EB%B9%84%EC%8A%A4-%ED%9A%8C%EC%9B%90-%EB%93%B1%EB%A1%9D%EC%97%AC%EB%B6%80-%EC%A1%B0%ED%9A%8C.md) — 연결한 계정 본인이 국세 서비스 회원으로 등록돼 있는지 입력 없이 조회합니다.
- [국세 전자고지 신청 현황 조회](docs/products/%EC%A0%84%EC%9E%90%EA%B3%A0%EC%A7%80-%EC%8B%A0%EC%B2%AD-%ED%98%84%ED%99%A9-%EC%A1%B0%ED%9A%8C.md) — 연결에 로그인한 사용자가 전자고지를 신청했는지, 언제부터 언제까지 적용되는지 확인합니다.
- [국세 증명서 내려받기](docs/products/%EC%A6%9D%EB%AA%85%EC%84%9C-%EB%82%B4%EB%A0%A4%EB%B0%9B%EA%B8%B0.md) — 국세완납증명, 사업자등록증명 등 신청해 둔 증명서를 증명서 ID로 출력해 PDF로 받습니다.
- [국세 증명서 서식 지정 신청](docs/products/%EC%A6%9D%EB%AA%85%EC%84%9C-%EC%84%9C%EC%8B%9D-%EC%A7%80%EC%A0%95-%EC%8B%A0%EC%B2%AD.md) — 국세완납증명, 사업자등록증명 등 증명서 서식을 선택해 홈택스에 발급을 신청하고, 접수되면 증명서 ID를 받습니다.
- [국세 증명서 신청 처리결과 조회](docs/products/%EA%B5%AD%EC%84%B8-%EC%A6%9D%EB%AA%85%EC%84%9C-%EC%8B%A0%EC%B2%AD-%EC%B2%98%EB%A6%AC%EA%B2%B0%EA%B3%BC-%EC%A1%B0%ED%9A%8C.md) — 신청한 국세 증명서 한 건의 현재 처리 상태를 증명서 아이디로 확인합니다.
- [국세 증명서 자동 신청](docs/products/%EC%A6%9D%EB%AA%85%EC%84%9C-%EC%9E%90%EB%8F%99-%EC%8B%A0%EC%B2%AD.md) — 로그인한 사업자 정보를 홈택스에서 가져와 신청서를 채우며, 서식을 정하지 않으면 국세완납증명으로 신청합니다.
- [국세 체납 내역 조회](docs/products/%EC%B2%B4%EB%82%A9-%EC%97%B0%EC%B2%B4-%EB%82%A9%EB%B6%80-%EB%82%B4%EC%97%AD-%EC%A1%B0%ED%9A%8C.md) — 납부기한을 넘긴 세금이 어느 세목에 얼마나 남아 있는지 봅니다.
- [국세 환급계좌 조회](docs/products/%EA%B5%AD%EC%84%B8-%ED%99%98%EA%B8%89%EA%B3%84%EC%A2%8C-%EC%A1%B0%ED%9A%8C.md) — 국세 환급금을 받을 계좌로 등록해 둔 계좌 목록을 조회합니다.
- [국세 환급금 조회](docs/products/%ED%99%98%EA%B8%89%EC%84%B8%EC%95%A1-%EC%A1%B0%ED%9A%8C-%EC%A0%95%EA%B8%B0%EC%8B%A0%EA%B3%A0.md) — 신고 뒤 결정된 국세 환급금이 실제로 지급됐는지 건별로 확인합니다.
- [국세완납증명서 발급](docs/products/%EA%B5%AD%EC%84%B8%EC%99%84%EB%82%A9%EC%A6%9D%EB%AA%85%EC%84%9C-%EC%8B%A0%EC%B2%AD.md) — 은행 대출과 공공 입찰, 거래처 계약에 필요한 국세완납증명서를 홈택스에 신청하고 증명서 ID를 받습니다.
- [국세완납증명서 자동 신청 후 내려받기](docs/products/%EC%A6%9D%EB%AA%85%EC%84%9C-%EC%9E%90%EB%8F%99-%EC%8B%A0%EC%B2%AD-%EB%82%B4%EB%A0%A4%EB%B0%9B%EA%B8%B0.md) — 로그인한 사업자 명의로 국세완납증명 1매를 신청하고, 발급되면 PDF로 받습니다.
- [나의 세무대리인 조회](docs/products/%EB%82%98%EC%9D%98%EC%84%B8%EB%AC%B4%EB%8C%80%EB%A6%AC%EC%9D%B8-%EC%A1%B0%ED%9A%8C.md) — 현재 우리 회사를 수임하고 있는 세무대리인이 누구인지, 언제부터 맡았고 어디까지 정보를 제공하기로 했는지 확인합니다.
- [납세사실증명서 발급](docs/products/%EB%82%A9%EC%84%B8%EC%82%AC%EC%8B%A4%EC%A6%9D%EB%AA%85%EC%84%9C-%EC%8B%A0%EC%B2%AD.md) — 납부한 기간을 정해 증명하는 납세사실증명서를 홈택스에 신청하고 증명서 ID를 받습니다.
- [법인세 중간예납 조회](docs/products/%EB%B2%95%EC%9D%B8%EC%84%B8-%EC%A4%91%EA%B0%84%EC%98%88%EB%82%A9-%EC%A1%B0%ED%9A%8C.md) — 현재 중간예납 기간에 해당하는 사업연도를 기준으로 법인세 중간예납 안내를 조회합니다.
- [부가가치세 과세표준증명원 발급](docs/products/%EB%B6%80%EA%B0%80%EA%B0%80%EC%B9%98%EC%84%B8-%EA%B3%BC%EC%84%B8%ED%91%9C%EC%A4%80%EC%A6%9D%EB%AA%85%EC%9B%90-%EC%8B%A0%EC%B2%AD.md) — 부가가치세 과세표준과 납부세액을 담은 증명원을 홈택스에 신청합니다.
- [부가세 법인세 신고서 조회](docs/products/%EC%84%B8%EA%B8%88-%EC%8B%A0%EA%B3%A0%EB%82%B4%EC%97%AD-%EC%A1%B0%ED%9A%8C.md) — 경정청구를 준비할 때 지난 세금 신고를 신고일자 기간으로 최대 6년까지 한 번에 모아 봅니다.
- [부가세 신고도움자료 조회](docs/products/%EB%B6%80%EA%B0%80%EC%84%B8-%EC%8B%A0%EA%B3%A0%EB%8F%84%EC%9B%80%EC%9E%90%EB%A3%8C-%EC%A1%B0%ED%9A%8C.md) — 부가가치세 신고 기간 하나의 신고 안내 사항과 신고 통계를 조회합니다.
- [부가세 신고서 작성과 신고](docs/products/vat-return-filing.md) — 준비하고 검토한 자료로 부가세 신고서를 작성해 값을 검증하고 제출합니다.
- [사업자 등록사항과 관할세무서 조회](docs/products/%EC%82%AC%EC%97%85%EC%9E%90-%EB%93%B1%EB%A1%9D%EC%82%AC%ED%95%AD-%EB%B0%8F-%EB%8B%B4%EB%8B%B9%EC%9E%90-%EC%95%88%EB%82%B4.md) — 내 사업장의 등록사항을 상호와 사업상태, 과세유형, 주업종까지 한 번에 확인하고 관할 세무서와 담당자 이름, 전화번호를 함께 받습니다.
- [사업자등록증 재발급](docs/products/%EC%82%AC%EC%97%85%EC%9E%90%EB%93%B1%EB%A1%9D%EC%A6%9D-%EC%9E%AC%EB%B0%9C%EA%B8%89-%EC%8B%A0%EC%B2%AD.md) — 사업자등록증 원본을 잃어버렸거나 훼손됐을 때 재발급을 신청하고 증명서 ID를 받습니다.
- [사업자등록증명원 발급](docs/products/%EC%82%AC%EC%97%85%EC%9E%90%EB%93%B1%EB%A1%9D-%EC%A6%9D%EB%AA%85.md) — 상대 회사가 요구하는 사업자등록증명을 제출처 조건에 맞춰 홈택스에 신청하고 증명서 ID를 받습니다.
- [소득금액증명원 발급](docs/products/%EC%A6%9D%EB%AA%85%EB%B0%9C%EA%B8%89-%EC%86%8C%EB%93%9D%EA%B8%88%EC%95%A1%EC%A6%9D%EB%AA%85%EC%9B%90.md) — 종합소득세 신고 내역을 근거로 한 소득금액증명을 홈택스에 신청하고 증명서 ID를 받습니다.
- [수출실적명세서 조회](docs/products/%EC%88%98%EC%B6%9C%EC%8B%A4%EC%A0%81%EB%AA%85%EC%84%B8%EC%84%9C-%EC%A1%B0%ED%9A%8C.md) — 선적 연도와 월을 입력하면 그 달에 선적된 수출실적을 한 쪽에 20건씩 조회합니다.
- [신용카드 매출자료 조회](docs/products/%EC%8B%A0%EC%9A%A9%EC%B9%B4%EB%93%9C-%EB%A7%A4%EC%B6%9C%EC%9E%90%EB%A3%8C-%EC%A1%B0%ED%9A%8C.md) — 홈택스에 모인 신용카드와 제로페이, 판매 결제대행 매출자료를 함께 받아옵니다.
- [원천세 기한후신고 제출](docs/products/%EC%9B%90%EC%B2%9C%EC%84%B8-%EA%B8%B0%ED%95%9C%ED%9B%84%EC%8B%A0%EA%B3%A0-%EC%A0%9C%EC%B6%9C.md) — 미리보기까지 마친 원천세 기한후신고서를 홈택스에 접수합니다.
- [원천세 수정신고 제출](docs/products/%EC%9B%90%EC%B2%9C%EC%84%B8-%EC%88%98%EC%A0%95%EC%8B%A0%EA%B3%A0-%EC%A0%9C%EC%B6%9C.md) — 미리보기까지 마친 원천세 수정신고서를 홈택스에 제출합니다.
- [원천세 신고 삭제신청 제출](docs/products/%EC%9B%90%EC%B2%9C%EC%84%B8-%EC%8B%A0%EA%B3%A0-%EC%82%AD%EC%A0%9C%EC%8B%A0%EC%B2%AD-%EC%A0%9C%EC%B6%9C.md) — 준비 단계에서 확인한 원천세 신고의 삭제신청을 홈택스에 제출합니다.
- [원천세 신고 접수 내역 조회](docs/products/%EC%9B%90%EC%B2%9C%EC%84%B8-%EC%8B%A0%EA%B3%A0-%EC%A0%91%EC%88%98-%EB%82%B4%EC%97%AD-%EC%A1%B0%ED%9A%8C.md) — 기간을 정해 접수된 원천세 신고를 정기신고, 수정신고, 기한후신고 구분 없이 받아 접수번호와 접수일, 납부세액을 확인합니다.
- [원천세 전자파일 변환신고 제출](docs/products/%EC%9B%90%EC%B2%9C%EC%84%B8-%EC%A0%84%EC%9E%90%ED%8C%8C%EC%9D%BC-%EB%B3%80%ED%99%98%EC%8B%A0%EA%B3%A0-%EC%A0%9C%EC%B6%9C.md) — 미리보기로 확인한 원천세 전자파일 변환신고 대상을 홈택스에 접수합니다.
- [원천세 정기신고 제출](docs/products/%EC%9B%90%EC%B2%9C%EC%84%B8-%EC%A0%95%EA%B8%B0%EC%8B%A0%EA%B3%A0-%EC%A0%9C%EC%B6%9C.md) — 작성과 검토를 마친 원천세 신고서를 홈택스에 접수합니다.
- [전자세금계산서 발급사실 조회](docs/products/%EC%A0%84%EC%9E%90%EC%84%B8%EA%B8%88%EA%B3%84%EC%82%B0%EC%84%9C-%EB%B0%9C%EA%B8%89%EC%82%AC%EC%8B%A4-%EC%A1%B0%ED%9A%8C.md) — 거래처에게 받은 전자세금계산서가 실제로 발급된 것인지 등록번호, 승인번호, 작성일자, 공급가액으로 확인합니다.
- [전자세금계산서 발행](docs/products/%EC%A0%84%EC%9E%90%EC%84%B8%EA%B8%88%EA%B3%84%EC%82%B0%EC%84%9C-%EB%B0%9C%ED%96%89.md) — 거래처 사업자등록번호와 품명, 수량, 단가, 공급일자를 넘기면 홈택스에 전자세금계산서를 발행합니다.
- [전자세금계산서 수정 취소](docs/products/%EC%A0%84%EC%9E%90%EC%84%B8%EA%B8%88%EA%B3%84%EC%82%B0%EC%84%9C-%EB%B0%9C%ED%96%89%EC%B7%A8%EC%86%8C.md) — 이미 발행한 전자세금계산서를 원본 승인번호로 지목해, 원본 전액을 취소하는 수정세금계산서를 발행합니다.
- [전자세금계산서 조회](docs/products/%EC%A0%84%EC%9E%90%EC%84%B8%EA%B8%88%EA%B3%84%EC%82%B0%EC%84%9C-%EB%AA%A9%EB%A1%9D.md) — 홈택스에 쌓인 전자세금계산서를 기간과 매출 매입 구분으로 받아옵니다.
- [전자세금계산서 합계표 조회](docs/products/%EC%A0%84%EC%9E%90%EC%84%B8%EA%B8%88%EA%B3%84%EC%82%B0%EC%84%9C-%ED%95%A9%EA%B3%84%ED%91%9C.md) — 부가가치세 신고에 사용하는 전자세금계산서 매출과 매입 합계를 홈택스에서 받아옵니다.
- [중소기업 취업자 소득세 감면 명세 조회](docs/products/%EC%A4%91%EC%86%8C%EA%B8%B0%EC%97%85-%EC%B7%A8%EC%97%85%EC%9E%90-%EC%86%8C%EB%93%9D%EC%84%B8-%EA%B0%90%EB%A9%B4-%EB%AA%85%EC%84%B8-%EC%A1%B0%ED%9A%8C.md) — 연결한 사업자가 제출한 중소기업 취업자 소득세 감면 명세의 제출 내역과 감면 대상자 목록을 조회합니다.
- [지급명세서 조회](docs/products/%EC%A7%80%EA%B8%89%EB%AA%85%EC%84%B8%EC%84%9C-%EC%A1%B0%ED%9A%8C.md) — 홈택스에 제출된 지급명세서를 소득 종류와 제출 연월로 좁혀 조회합니다.
- [폐업사실증명서 발급](docs/products/%ED%8F%90%EC%97%85%EC%82%AC%EC%8B%A4%EC%A6%9D%EB%AA%85%EC%84%9C-%EC%8B%A0%EC%B2%AD.md) — 폐업 신고를 마친 사업자의 폐업사실증명서를 홈택스에 신청하고 증명서 ID를 받습니다.
- [표준재무제표증명원 발급](docs/products/%ED%91%9C%EC%A4%80%EC%9E%AC%EB%AC%B4%EC%A0%9C%ED%91%9C%EC%A6%9D%EB%AA%85%EC%9B%90-%EC%8B%A0%EC%B2%AD.md) — 은행 여신이나 투자 심사에서 요구하는 표준재무제표증명원을 필요한 연도로 정해 홈택스에 신청합니다.
- [현금영수증 매입 내역 조회](docs/products/%ED%98%84%EA%B8%88%EC%98%81%EC%88%98%EC%A6%9D-%EC%82%AC%EC%97%85%EC%9A%A9-%EC%8B%A0%EC%9A%A9%EC%B9%B4%EB%93%9C-%EB%A7%A4%EC%9E%85%EC%84%B8%EC%95%A1-%EA%B3%B5%EC%A0%9C-%ED%99%95%EC%9D%B8-%EB%B3%80%EA%B2%BD-%EC%A1%B0%ED%9A%8C.md) — 직원들이 현금으로 지출한 비용이 어디에 얼마나 잡혔는지 기간별로 받아옵니다.
- [현금영수증 매출 내역 조회](docs/products/%ED%98%84%EA%B8%88%EC%98%81%EC%88%98%EC%A6%9D-%EB%A7%A4%EC%B6%9C%EB%82%B4%EC%97%AD.md) — 가게에서 나간 현금영수증 매출을 기간별로 모아 봅니다.
- [현금영수증 발급](docs/products/%ED%98%84%EA%B8%88%EC%98%81%EC%88%98%EC%A6%9D-%EB%B0%9C%ED%96%89.md) — 현금으로 결제한 고객의 현금영수증을 휴대전화 번호나 사업자등록번호로 발급합니다.
- [현금영수증 발급사실 조회](docs/products/%ED%98%84%EA%B8%88%EC%98%81%EC%88%98%EC%A6%9D-%EB%B0%9C%EA%B8%89%EC%82%AC%EC%8B%A4-%EC%A1%B0%ED%9A%8C.md) — 받은 현금영수증이 실제로 발급된 것인지 사업자등록번호, 거래일자, 승인번호, 거래금액으로 확인합니다.
- [홈택스 거래처 목록 조회](docs/products/%EC%A0%84%EC%9E%90%EC%84%B8%EA%B8%88%EA%B3%84%EC%82%B0%EC%84%9C-%EA%B1%B0%EB%9E%98%EC%B2%98-%EA%B4%80%EB%A6%AC.md) — 홈택스에 등록해 둔 전자세금계산서 거래처를 등록번호나 상호, 대표자명으로 찾습니다.
- [휴업사실증명서 발급](docs/products/%ED%9C%B4%EC%97%85%EC%82%AC%EC%8B%A4%EC%A6%9D%EB%AA%85%EC%84%9C-%EC%8B%A0%EC%B2%AD.md) — 휴업 신고를 마친 사업자의 휴업사실증명서를 기관에 신청하고 증명서 ID를 받습니다.

### 환급금 세액공제 지원금 통합 진단

- [환급금 세액공제 지원금 통합 진단](docs/products/hidden-money-pack-report-v1-generate.md) — 국세와 지방세 환급금, 신고 내역, 고용 이력, 두루누리 지원, 고용지원금 진단을 한 번에 조회하고 연도별 인원을 입력하면 고용 세액공제 예상액까지 한 장으로 정리합니다.

### BC카드 기업카드

- [BC카드 기업카드 이용내역 조회](docs/products/bc%EC%B9%B4%EB%93%9C-%EA%B8%B0%EC%97%85%EC%B9%B4%EB%93%9C-%EC%9D%B4%EC%9A%A9%EB%82%B4%EC%97%AD-%EC%A1%B0%ED%9A%8C.md) — 연결한 법인의 기업카드 승인내역을 마지막 페이지까지 모아 한 번에 받습니다.

### Google 마케팅

- [구글 애널리틱스 속성 관리](docs/products/google-analytics-measurement-create.md) — 애널리틱스 계정 번호와 속성 이름, 시간대를 입력하면 그 계정 아래에 새 속성을 만듭니다.
- [구글 애즈 검색 캠페인 관리](docs/products/google-ads-search-campaign-create.md) — 캠페인 이름과 일일 예산, 연결 페이지, 광고 제목과 설명, 키워드를 추가하면 일시정지 상태의 검색 캠페인을 만듭니다.
- [구글 애즈 광고 성과 조회](docs/products/google-ads-channels-report.md) — 광고 계정과 기간, 지표를 정하면 검색, 디스플레이, Performance Max, Demand Gen 네 유형의 성과를 함께 받습니다.
- [구글 애즈 광고 영상 관리](docs/products/google-ads-video-upload.md) — 1GB 이하의 영상 파일을 올려 두고 파일 번호와 영상 제목을 입력하면 광고 계정에 영상을 올립니다.
- [구글 애즈 광고그룹 광고 키워드 조회](docs/products/google-ads-campaign-detail-read.md) — 캠페인 번호를 입력하면 그 캠페인의 광고그룹, 광고, 키워드, 제외 키워드, 자산그룹 목록을 받습니다.
- [구글 애즈 디맨드젠 캠페인 관리](docs/products/google-ads-demand-gen-campaign-create.md) — 이름과 예산, 연결 페이지, 제목과 설명, 이미지와 로고 번호를 입력하면 멈춘 상태의 Demand Gen 캠페인을 만듭니다.
- [구글 애즈 디스플레이 캠페인 관리](docs/products/google-ads-display-campaign-create.md) — 이름과 예산, 연결 페이지, 광고 문구, 먼저 올린 이미지 번호를 입력하면 멈춘 상태의 디스플레이 캠페인을 만듭니다.
- [구글 애즈 PMAX 캠페인 관리](docs/products/google-ads-pmax-campaign-create.md) — 이름과 예산, 연결 페이지, 제목과 설명, 이미지와 로고 번호를 입력하면 멈춘 상태의 Performance Max 캠페인을 만듭니다.
- [서치 콘솔 검색 실적 조회](docs/products/google-search-performance.md) — 검색에서 얼마나 노출되고 눌렸는지, 어떤 검색어로 들어왔는지 받아 갑니다.
- [서치 콘솔 사이트 등록과 사이트맵 제출](docs/products/google-search-console-site-add.md) — 사이트 주소를 입력하면 연결한 계정의 사이트 목록에 그 사이트를 더합니다.
- [서치 콘솔 색인 상태 조회](docs/products/google-index-status.md) — 페이지 하나가 검색에 등록돼 있는지, 막혀 있다면 무엇이 막는지 알려 줍니다.
- [웹사이트 성과 조회](docs/products/google-analytics-report.md) — 선택한 기간의 방문과 이용 지표를 표로 받아 갑니다.
- [유튜브 영상 관리](docs/products/google-youtube-video-update.md) — 영상 번호와 변경할 항목을 입력하면 제목이나 설명, 태그, 카테고리, 공개 범위 같은 영상 정보를 수정합니다.
- [유튜브 채널 성과 조회](docs/products/google-youtube-analytics-report.md) — 채널과 기간, 지표를 정하면 조회수와 시청 시간, 구독자 같은 채널 지표를 행으로 받습니다.
- [Google 측정 설정 진단](docs/products/google-analytics-measurement-audit.md) — 연결한 계정의 측정 설정에서 데이터 수집 경로와 주요 이벤트가 빠졌거나 지정되지 않은 자리를 목록으로 알려 줍니다.
- [GTM 태그 설정 점검](docs/products/google-tag-manager-tag-audit.md) — 컨테이너 경로를 입력하면 게시된 태그가 모두 일시정지돼 있는지, 발동 트리거가 없어 동작하지 않는 태그가 있는지 점검합니다.
- [GTM 태그 편집과 게시](docs/products/google-tag-manager-tag-create.md) — 컨테이너와 작업공간, 태그 이름과 유형을 입력하면 그 작업공간에 태그를 만듭니다.

### IBK기업은행 빠른조회

- [IBK기업은행 빠른조회 계좌 잔액 요약 조회](docs/products/ibk-fast-account-accounts-quick-summary-get.md) — IBK기업은행 계좌의 예금주와 원장잔액, 최근 일자별 입금과 출금 요약을 한 번에 받습니다.

### KB국민은행 빠른조회

- [KB국민은행 빠른조회 거래내역 조회](docs/products/kb-fast-account-accounts-transaction-history-search.md) — KB국민은행 계좌의 거래내역을 기간으로 조회하고, 건마다 거래 상대방이 붙어 어디서 들어온 돈인지 확인합니다.

### KB국민카드 기업카드

- [KB국민카드 기업카드 이용내역 조회](docs/products/kb-biz-card-approvals-result.md) — 페이지를 하나씩 넘겨 가며 받는 대신, 조건에 걸린 법인카드 승인 건을 전부 모아 한 번에 돌려받습니다.

### NH농협은행 빠른조회

- [NH농협은행 빠른조회 거래내역 조회](docs/products/nh-fast-account-transaction-history-search.md) — 시작일과 종료일을 정해 NH농협은행 계좌의 거래내역을 받습니다.

### NH농협카드 기업카드

- [NH농협카드 기업카드 이용내역 조회](docs/products/nh%EB%86%8D%ED%98%91%EC%B9%B4%EB%93%9C-%EA%B8%B0%EC%97%85%EC%B9%B4%EB%93%9C-%EC%9D%B4%EC%9A%A9%EB%82%B4%EC%97%AD-%EC%A1%B0%ED%9A%8C.md) — 연결한 법인의 기업카드 승인내역을 마지막 페이지까지 모아 한 번에 받습니다.

### XBOSS 마케팅 분석

- [광고 개선 제안](docs/products/marketing-optimization-suggest.md) — 키워드와 검색어, 소재, 입찰의 성과 숫자와 직접 정한 기준을 입력하면 손볼 후보를 근거 숫자와 함께 선택합니다.
- [ROAS 마케팅 성과 보고](docs/products/marketing-growth-review.md) — 보고 기간과 채널별 광고비를 입력하면 통화별 광고비 합계와 ROAS, 고객 획득 비용 CAC, 목표 달성률을 한 번에 계산합니다.

## 도움말

[시작 안내](docs/quickstart.md) ,  [연결 문제 해결](docs/troubleshooting.md) ,  [공식 개발 문서](https://developer.xdata.kr) ,  [서비스 문의](https://xboss.biz/service-inquiry)

상품별 지원 범위와 이용 조건은 [XBOSS 공식 안내](https://xboss.biz/service-products)에서 확인하세요.

이 저장소의 코드는 [MIT 라이선스](LICENSE)로 제공합니다. XBOSS 서비스 이용에는 서비스의 이용 조건이 적용됩니다.
