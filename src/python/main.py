def calculate_employee_risk(click_history: int, reported_phish: int):
    score = 100 + (click_history * 25) - (reported_phish * 10)
    return {"risk_score": score, "risk_level": "High" if score > 130 else "Medium" if score > 100 else "Low"}

if __name__ == "__main__":
    print("Employee Risk Assessment:", calculate_employee_risk(2, 1))
