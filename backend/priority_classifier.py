import json
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report

# 1. Load JSON file
with open("data/kyc.json", "r") as f:
    data = json.load(f)

# 2. Convert JSON → DataFrame
df = pd.DataFrame(data)

# 3. Encode categorical variable (caste)
le = LabelEncoder()
df["caste_encoded"] = le.fit_transform(df["caste"])

# 4. Define features and target
# Features: family_income, family_members, caste
X = df[["family_income", "family_members", "caste_encoded"]]

# Rule: priority → based on caste + income + family size
def assign_priority(row):
    score = 0
    # Caste weight
    if row["caste"] == "SC":
        score += 3
    elif row["caste"] == "ST":
        score += 2
    elif row["caste"] == "OBC":
        score += 1
    else:
        score += 0
    
    # Lower income → higher priority
    if row["family_income"] < 3000:
        score += 3
    elif row["family_income"] < 7000:
        score += 2
    elif row["family_income"] < 15000:
        score += 1

    # More family members → higher priority
    if row["family_members"] >= 6:
        score += 1

    # Priority classification
    if score >= 6:
        return "High"
    elif score >= 3:
        return "Medium"
    else:
        return "Low"

df["priority"] = df.apply(assign_priority, axis=1)

# Target variable
y = df["priority"]

# 5. Train-test split
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=42)

# 6. Decision Tree Model
dt_model = DecisionTreeClassifier(random_state=42)
dt_model.fit(X_train, y_train)
y_pred_dt = dt_model.predict(X_test)

print("=== Decision Tree Results ===")
print(classification_report(y_test, y_pred_dt))

# 7. Random Forest Model
rf_model = RandomForestClassifier(n_estimators=100, random_state=42)
rf_model.fit(X_train, y_train)
y_pred_rf = rf_model.predict(X_test)

print("=== Random Forest Results ===")
print(classification_report(y_test, y_pred_rf))

# 8. Show predictions for all candidates
df["DT_Prediction"] = dt_model.predict(X)
df["RF_Prediction"] = rf_model.predict(X)

print("\nFinal Priority Classification:\n")
print(df[["bId", "name", "family_income", "caste", "family_members", "priority", "DT_Prediction", "RF_Prediction"]])

# 9. Export results for frontend (priority page)
df[["bId", "name", "priority"]].to_json("priority_output.json", orient="records", indent=2)
print("\n✅ priority_output.json saved (use in frontend)")
