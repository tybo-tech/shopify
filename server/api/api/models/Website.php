<?php
include_once 'Database.php';
include_once 'Element.php';
include_once 'Page.php';
include_once 'WebsiteHelper.php';
class Website extends Database
{
    private Page $pageService;
    private WebsiteHelper $helper;
    private Element $elementService;

    private function load()
    {
        $this->elementService = new Element($this->_conn);
        $this->pageService = new Page($this->_conn);
        $this->helper = new WebsiteHelper();
    }
    public function add($model)
    {
        $this->load();
        $query = "INSERT INTO Website (name, url,slug) VALUES (:name, :url,:slug)";
        $params = [':name' => $model->name, ':url' => $model->url, ':slug' => $model->slug];
        $this->executeQuery($query, $params);
        $websiteId = $this->_conn->lastInsertId();
        $this->pageService->createPages($websiteId);
        return $this->get($model->slug, 'home', '');
    }

    public function get($slug, $pageId, $dataId)
    {
        $this->load();
        $query = "SELECT * FROM Website WHERE slug = :slug";
        $params = [':slug' => $slug];
        $website = $this->executeQuery($query, $params)->fetch(PDO::FETCH_ASSOC);
        $elements = $this->elementService->getElementsByWebsiteId($website['id']);
        $stylesService = new ElementStyles($this->_conn);
        $tyles = $stylesService->getStylesByWebsiteId($website['id']);
        $pages = $this->pageService->getPagesByWebsiteId($website['id']);
        $website["pages"] = $pages;
        $currentPage = $this->helper->getCurrentPage($pages, $pageId);
        $elements = $this->helper->mapStyles($elements, $tyles);
        $currentPage["body"] = $this->helper->mapElements($elements, $currentPage['id']);
        $website["currentPage"] = $currentPage;
        return $website;
    }

    public function update($model)
    {
        $query = "UPDATE Website SET name = :name, url = :url, slug = :slug WHERE id = :id";
        $params = [':id' => $model->id, ':name' => $model->name, ':url' => $model->url, ':slug' => $model->slug];
        return $this->executeQuery($query, $params);
    }

    public function delete($productId)
    {
        $query = "DELETE FROM Website WHERE id = :id";
        $params = [':id' => $productId];
        return $this->executeQuery($query, $params);
    }

    // Add pages


}
