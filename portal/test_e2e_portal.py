import time
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

BASE_URL = "http://localhost:5173"

def run_e2e_portal():
    driver = webdriver.Chrome()
    driver.maximize_window()
    wait = WebDriverWait(driver, 15)

    try:
        print("\n=== [E2E] PARCOURS CLIENT COMPLET (FLUX RÉSERVATION) ===")
        
        # 1. Accueil
        driver.get(BASE_URL)
        search_btn = wait.until(EC.element_to_be_clickable((By.XPATH, "//button[contains(., 'Rechercher')]")))
        search_btn.click()

        # 2. Page Recherche -> Détails
        wait.until(EC.url_contains("/search"))
        detail_link = wait.until(EC.element_to_be_clickable((By.XPATH, "//a[contains(text(), 'Voir détails')]")))
        driver.execute_script("arguments[0].click();", detail_link)

        # 3. Page Détails -> Formulaire Info
        wait.until(EC.url_contains("/details/"))
        reserve_btn = wait.until(EC.element_to_be_clickable((By.XPATH, "//a[contains(text(), 'Réserver maintenant')]")))
        driver.execute_script("arguments[0].click();", reserve_btn)

        # 4. Formulaire Info Client
        wait.until(EC.url_contains("/reservation/info/"))
        print("   Saisie des coordonnées...")
        wait.until(EC.presence_of_element_located((By.NAME, "fullName"))).send_keys("Mohammed Alami")
        driver.find_element(By.NAME, "phone").send_keys("600112233")
        driver.find_element(By.NAME, "email").send_keys("m.alami@email.com")
        driver.find_element(By.NAME, "license").send_keys("12/345678")
        
        # Cocher l'acceptation
        check_info = driver.find_element(By.NAME, "accept")
        driver.execute_script("arguments[0].click();", check_info)
        driver.find_element(By.XPATH, "//button[contains(., 'Continuer')]").click()

        # 5. Page Summary (Récapitulatif)
        wait.until(EC.url_contains("/reservation/summary/"))
        print("   Résumé affiché. Acceptation des CGV...")
        # Cliquer sur la case à cocher via son ID (acceptTerms)
        check_summary = wait.until(EC.presence_of_element_located((By.ID, "acceptTerms")))
        driver.execute_script("arguments[0].click();", check_summary)
        
        # Bouton Continuer du Summary
        btn_to_confirm = driver.find_element(By.XPATH, "//button[text()='Continuer']")
        driver.execute_script("arguments[0].click();", btn_to_confirm)

        # 6. Page Confirm (L'Étape Finale qui manquait)
        wait.until(EC.url_contains("/reservation/confirm/"))
        print("   Page de confirmation finale. Validation du code YAAN...")
        
        # Cocher l'acceptation finale
        final_check = wait.until(EC.presence_of_element_located((By.ID, "accept")))
        driver.execute_script("arguments[0].click();", final_check)
        
        # Cliquer sur "Confirmer la réservation"
        btn_final = driver.find_element(By.XPATH, "//button[contains(text(), 'Confirmer la réservation')]")
        driver.execute_script("arguments[0].click();", btn_final)

        # 7. Page Success
        wait.until(EC.url_contains("/reservation/success"))
        print("✅ SUCCÈS E2E : Réservation confirmée et Référence générée !")

    except Exception as e:
        print(f"❌ ÉCHEC E2E : {e}")
        driver.save_screenshot("e2e_portal_crash.png")
    finally:
        driver.quit()

if __name__ == "__main__":
    run_e2e_portal()