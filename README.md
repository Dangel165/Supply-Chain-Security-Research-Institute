# 공급망 보안 연구소

## 교육 목적
방어적 보안 테스트를 위한 의존성 혼란(Dependency Confusion) 및 타이포스쿼팅(Typosquatting) 공격 벡터를 시연합니다. 보안 팀이 의존성 해석, 패키지 검증 및 CI/CD 파이프라인 강화를 검증하는 데 사용됩니다.

## 시연된 공격 벡터

### 1. 의존성 혼란
조직은 공개 패키지와 동일한 이름의 내부 패키지를 사용합니다. 공격자가 더 높은 버전 번호로 공개 레지스트리에 업로드합니다. 빌드 시스템이 내부 패키지 대신 악성 공개 패키지를 가져옵니다.

### 2. 타이포스쿼팅
공격자가 인기 패키지와 유사한 패키지 이름을 등록합니다(예: `requests` 대신 `reqeusts`). 개발자가 의존성 이름을 잘못 입력하면 악성 패키지를 가져옵니다.

## 실습 구성 요소
- **시뮬레이션 패키지 레지스트리**: 테스트용 로컬 npm/PyPI 미러
- **취약한 빌드 파이프라인**: 안전하지 않은 의존성 해석 시연
- **공격 패키지 예제**: 교육용 악성 패키지(무력화됨)
- **탐지 도구**: 의존성 검증 및 모니터링

## 방어적 사용 사례
- 공급망 공격 인식에 대한 보안 팀 교육
- 의존성 스캐닝 도구 테스트(Snyk, Dependabot, npm audit)
- package.json/requirements.txt 보안 정책 검증
- 의존성 공격에 대한 CI/CD 파이프라인 강화
- SOC 교육을 위한 레드팀 연습

## 법적 및 윤리적 고지
**승인된 보안 연구 전용**

이 실습은 다음을 위해 설계되었습니다:
- 내부 보안 교육 환경
- 서면 동의를 받은 승인된 침투 테스트
- 기관 승인을 받은 학술 보안 연구
- 방어 도구 개발 및 검증

## 아키텍처
```
supply_chain_security_lab/
├── attack_packages/       # 악성 패키지 예제 (교육용)
├── vulnerable_pipeline/   # 안전하지 않은 빌드 구성
├── detection_tools/       # 방어 모니터링 스크립트
├── registry_simulator/    # 로컬 패키지 레지스트리
└── hardening_guide.md    # 완화 전략
```

## 빠른 시작 (격리된 환경만)
```bash
# 격리된 VM/컨테이너에서 실행 - 실제 레지스트리에 대한 네트워크 액세스 없음
npm install
node registry_simulator/start.js
node vulnerable_pipeline/build.js
node detection_tools/scan.js
```

## 교육된 완화 전략
1. 패키지 해시 검증 (하위 리소스 무결성)
2. 범위 격리를 사용한 프라이빗 레지스트리 구성
3. 의존성 잠금 파일 (package-lock.json, yarn.lock)
4. CI/CD의 자동화된 보안 스캐닝
5. 코드 서명 및 출처 검증

## 참고 자료
- MITRE ATT&CK: T1195.001 (공급망 침해)
- NIST SP 800-161: 공급망 위험 관리
- OWASP Top 10 2021: A06 (취약한 구성 요소)

SentinelCore 보안 감사 교육 요구 사항에 따라 구축되었습니다.
