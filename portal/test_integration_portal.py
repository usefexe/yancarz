import time
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.common.keys import Keys

# --- CONFIGURATION ---
BASE_URL = "http://localhost:5173" 

def run_integration_bugs():
    driver = webdriver.Chrome()
    driver.maximize_window()
    wait = WebDriverWait(driver, 12)
    
    try:
        print("\n=== [INTÉGRATION] RECHERCHE APPROFONDIE DE FAILLES PORTAL ===")

        # --- BUG TEST 1 : LOGIQUE DES DATES (CRITIQUE) ---
        print("\n[TEST 1] Vérification de la cohérence des dates...")
        driver.get(BASE_URL)
        # On essaie de mettre une date de retour (TO) AVANT la date de départ (FROM)
        date_from = driver.find_element(By.NAME, "from")
        date_to = driver.find_element(By.NAME, "to")
        
        # On utilise JS pour forcer des dates incohérentes
        driver.execute_script("arguments[0].value = '2026-03-25';", date_from) # Départ le 25
        driver.execute_script("arguments[0].value = '2026-03-10';", date_to)   # Retour le 10 (Impossible)
        
        driver.find_element(By.XPATH, "//button[contains(., 'Rechercher')]").click()
        time.sleep(2)
        
        if "/search" in driver.current_url:
            print("❌ BUG DÉTECTÉ : Le système autorise la recherche avec un retour antérieur au départ !")
        else:
            print("✅ OK : La recherche est bloquée pour des dates incohérentes.")

        # --- BUG TEST 2 : SÉCURITÉ URL (ACCÈS DIRECT SUCCESS) ---
        print("\n[TEST 2] Tentative d'accès forcé à la page Success via URL...")
        driver.get(f"{BASE_URL}/reservation/success")
        time.sleep(1)
        
        # Si on voit le texte de succès sans avoir réservé, c'est une faille
        if "confirmée" in driver.page_source.lower():
            print("❌ BUG SÉCURITÉ : Accès direct à la page de succès possible sans réservation !")
        else:
            print("✅ OK : La page de succès est protégée ou vide.")

        # --- BUG TEST 3 : VALIDATION PROFIL (QUALITÉ DES DONNÉES) ---
        print("\n[TEST 3] Validation du format d'email (Profil)...")
        driver.get(f"{BASE_URL}/profile")
        # On ouvre l'onglet Mon profil
        wait.until(EC.element_to_be_clickable((By.XPATH, "//button[contains(., 'Mon profil')]"))).click()
        
        email_input = wait.until(EC.presence_of_element_located((By.CSS_SELECTOR, "input[type='email']")))
        email_input.send_keys(Keys.CONTROL + "a")
        email_input.send_keys(Keys.BACKSPACE)
        email_input.send_keys("pas_un_email@@com") # Format invalide
        
        driver.find_element(By.XPATH, "//button[text()='Enregistrer']").click()
        time.sleep(1)
        print("⚠️ NOTE : Vérifiez si le navigateur bloque l'envoi. Sinon, c'est un manque de validation.")

        # --- BUG TEST 4 : SÉCURITÉ TUNNEL (RAPPEL CGV) ---
        print("\n[TEST 4] Vérification du verrouillage du bouton Continuer (CGV)...")
        driver.get(f"{BASE_URL}/reservation/summary/1") 
        btn_continue = wait.until(EC.presence_of_element_located((By.XPATH, "//button[text()='Continuer']")))
        
        if "opacity-50" in btn_continue.get_attribute("class") or "pointer-events-none" in btn_continue.get_attribute("class"):
            print("✅ OK : Le bouton est bien verrouillé tant que les CGV ne sont pas acceptées.")
        else:
            print("❌ BUG : Le tunnel de réservation permet de tricher sur l'acceptation des conditions !")

    except Exception as e:
        print(f"❌ ERREUR TECHNIQUE : {e}")
    finally:
        print("\n--- FIN DE LA CHASSE AUX BUGS PORTAL ---")
        driver.quit()

if __name__ == "__main__":
    run_integration_bugs()