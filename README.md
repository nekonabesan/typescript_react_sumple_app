# typescript_react_sumple_app
## Script実行環境の整備
### 1 Python と venv を apt-get で導入
sudo apt-get update
sudo apt-get install -y python3 python3-venv python3-pip python-is-python3

### 2 プロジェクト直下で仮想環境を作成・有効化
cd ~/typescript_react_sumple_app
python -m venv .venv
source .venv/bin/activate

### 3 スクリプト依存パッケージを導入
python -m pip install --upgrade pip
python -m pip install pypdf

### 4 実行
python scripts/convert_pdf_to_marksdown.py